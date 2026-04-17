import React, { useCallback, useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Share, Linking } from 'react-native';
import * as Notifications from 'expo-notifications';
import {
  Text,
  useTheme,
  List,
  Divider,
  Avatar,
  Button,
  Card,
  Switch,
  Dialog,
  Portal,
  Paragraph,
} from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { router } from 'expo-router';
import { signOut } from 'firebase/auth';
import { auth } from '@/src/services/firebase';
import { clearKey } from '@/src/services/cryptoService';
import { clearQueue } from '@/src/utils/offlineMutationQueue';
import { mmkvPersister } from '@/src/utils/queryPersister';
import { useAuthStore, selectUser, selectPartner, selectCouple } from '@/src/stores/authStore';
import { useCouple } from '@/src/hooks/useCouple';
import { useUIStore } from '@/src/stores/uiStore';
import { useToastStore } from '@/src/stores/toastStore';
import { formatInviteCode } from '@/src/utils/inviteCode';
import { GlassCard } from '@/src/components/GlassCard';
import { useBiometricLock } from '@/src/hooks/useBiometricLock';
import { exportUserData, deleteAllUserData } from '@/src/services/gdprService';
import { dissolveCouple } from '@/src/services/coupleLifecycleService';
import { useCalendarSync } from '@/src/hooks/useCalendarSync';
import { useTasks } from '@/src/hooks/useTasks';
import { SwipeableTabView } from '@/src/components/SwipeableTabView';
import { hapticWarning, hapticLight, hapticSuccess } from '@/src/utils/haptics';
import { QuietHoursSettings } from '@/src/components/QuietHoursSettings';
import { colors, spacing, borderRadius, elevation } from '@/src/theme';

export default function AccountScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t, i18n } = useTranslation();

  const user = useAuthStore(selectUser);
  const partner = useAuthStore(selectPartner);
  const couple = useAuthStore(selectCouple);
  const { createCouple } = useCouple();
  const { themeMode, setThemeMode } = useUIStore();
  const [showInviteCode, setShowInviteCode] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showDissolveDialog, setShowDissolveDialog] = useState(false);
  const [isDissolving, setIsDissolving] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Check actual notification permission status
  useEffect(() => {
    Notifications.getPermissionsAsync().then(({ status }) => {
      setNotificationsEnabled(status === 'granted');
    });
  }, []);

  const {
    isAvailable: biometricAvailable,
    isEnabled: biometricEnabled,
    biometricType,
    toggleBiometric,
  } = useBiometricLock();
  const { isSyncing: calendarSyncing, syncAllTasks } = useCalendarSync();
  const { tasks } = useTasks();

  const userName = user?.displayName ?? t('assignment.me');
  const userEmail = user?.email ?? '';
  const partnerName = partner?.displayName ?? '';
  const isConnected = !!partner;

  const handleInvitePartner = useCallback(async () => {
    if (couple?.inviteCode) {
      setShowInviteCode(true);
    } else {
      try {
        await createCouple.mutateAsync();
        setShowInviteCode(true);
      } catch {
        // Error already handled by mutation onError
      }
    }
  }, [couple?.inviteCode, createCouple]);

  const handleToggleNotifications = useCallback(() => {
    setNotificationsEnabled((prev) => !prev);
    Linking.openSettings();
  }, []);

  const handleCycleTheme = useCallback(() => {
    const modes: ('system' | 'light' | 'dark')[] = ['system', 'light', 'dark'];
    const currentIndex = modes.indexOf(themeMode ?? 'system');
    const nextMode = modes[(currentIndex + 1) % modes.length];
    setThemeMode(nextMode);
    hapticLight();
  }, [themeMode, setThemeMode]);

  const handleShareCode = useCallback(() => {
    if (!couple?.inviteCode) return;
    Share.share({
      message: `${t('pairing.shareVia')} ${formatInviteCode(couple.inviteCode)}`,
    });
  }, [couple?.inviteCode, t]);

  const handleLanguageToggle = useCallback(() => {
    const newLang = i18n.language === 'pt' ? 'en' : 'pt';
    i18n.changeLanguage(newLang);
    useUIStore.getState().setLanguage(newLang);
    hapticLight();
  }, [i18n]);

  const handleExportData = useCallback(async () => {
    if (!user) return;
    setIsExporting(true);
    try {
      const data = await exportUserData(user.id, couple?.id);
      await Share.share({
        message: JSON.stringify(data, null, 2),
        title: 'Dueit Data Export',
      });
      useToastStore.getState().show(t('gdpr.exportSuccess'), 'success');
    } catch {
      useToastStore.getState().show(t('gdpr.exportError'));
    } finally {
      setIsExporting(false);
    }
  }, [user, couple?.id, t]);

  const handleDeleteAccount = useCallback(async () => {
    if (!user) return;
    setShowDeleteDialog(false);
    setIsDeleting(true);
    try {
      await deleteAllUserData(user.id, couple?.id);
      useToastStore.getState().show(t('gdpr.deleteSuccess'), 'success');
    } catch {
      useToastStore.getState().show(t('gdpr.deleteError'));
    } finally {
      setIsDeleting(false);
    }
  }, [user, couple?.id, t]);

  const handleCalendarSync = useCallback(async () => {
    const count = await syncAllTasks(tasks ?? []);
    if (count > 0) {
      useToastStore.getState().show(t('calendarSync.synced', { count }), 'success');
    } else {
      useToastStore.getState().show(t('calendarSync.permissionDenied'));
    }
  }, [syncAllTasks, tasks, t]);

  const handleDissolveCouple = useCallback(async () => {
    if (!couple?.id || isDissolving) return;
    setIsDissolving(true);
    try {
      const { purgeAfterDays } = await dissolveCouple(couple.id);
      setShowDissolveDialog(false);
      useToastStore.getState().show(
        t('couple.dissolved', {
          defaultValue: 'Couple dissolved. Data will be purged in {{days}} days.',
          days: purgeAfterDays,
        }),
      );
      // Server revoked our refresh token — onAuthStateChanged will sign us out.
    } catch {
      useToastStore.getState().show(t('errors.generic'));
    } finally {
      setIsDissolving(false);
    }
  }, [couple?.id, isDissolving, t]);

  const handleLogout = useCallback(async () => {
    hapticWarning();
    try {
      // Clear sensitive data before signing out
      if (couple?.id) {
        clearKey(couple.id);
      }
      clearQueue();
      mmkvPersister.removeClient();
      await signOut(auth);
    } catch {
      useToastStore.getState().show(t('errors.generic'));
    }
  }, [t, couple?.id]);

  return (
    <SwipeableTabView tabIndex={3}>
      <View
        style={[
          styles.screen,
          { backgroundColor: theme.colors.background, paddingTop: insets.top },
        ]}
        testID="account-screen"
      >
        <ScrollView contentContainerStyle={styles.content}>
          <Text
            variant="headlineLarge"
            style={{ color: theme.colors.onBackground, marginBottom: spacing.xl }}
            accessibilityRole="header"
          >
            {t('account.title')}
          </Text>

          {/* Profile Card */}
          <GlassCard style={styles.profileCard}>
            <View style={styles.profileRow}>
              <Avatar.Text
                size={56}
                label={userName.charAt(0)}
                style={{ backgroundColor: colors.primary }}
                accessibilityLabel={userName}
              />
              <View style={styles.profileInfo}>
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
                  {userName}
                </Text>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                  {userEmail}
                </Text>
              </View>
            </View>

            {isConnected && (
              <View style={styles.partnerRow}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {t('account.partner')}:
                </Text>
                <Avatar.Text
                  size={28}
                  label={partnerName.charAt(0)}
                  style={{ backgroundColor: colors.secondary, marginLeft: spacing.sm }}
                />
                <Text
                  variant="bodyMedium"
                  style={{ color: theme.colors.onSurface, marginLeft: spacing.sm }}
                >
                  {partnerName}
                </Text>
              </View>
            )}

            {!isConnected && !showInviteCode && (
              <Button
                mode="outlined"
                onPress={handleInvitePartner}
                loading={createCouple.isPending}
                style={{ marginTop: spacing.md }}
                textColor={colors.primary}
                accessibilityRole="button"
                accessibilityLabel={t('account.invitePartner')}
              >
                {t('account.invitePartner')}
              </Button>
            )}

            {!isConnected && showInviteCode && couple?.inviteCode && (
              <Card
                style={{ marginTop: spacing.md, borderRadius: borderRadius.md, ...elevation.md }}
                mode="elevated"
              >
                <Card.Content style={{ alignItems: 'center' }}>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    {t('pairing.yourCode')}
                  </Text>
                  <Text
                    variant="titleLarge"
                    style={{
                      color: colors.primary,
                      letterSpacing: 3,
                      fontWeight: '700',
                      marginVertical: spacing.sm,
                    }}
                  >
                    {formatInviteCode(couple.inviteCode)}
                  </Text>
                  <Button mode="text" onPress={handleShareCode} icon="share-variant" compact>
                    {t('pairing.shareVia')}
                  </Button>
                </Card.Content>
              </Card>
            )}
          </GlassCard>

          <Divider style={{ marginVertical: spacing.md }} />

          {/* Settings List */}
          <List.Section>
            <List.Item
              title={t('account.notifications')}
              description={
                notificationsEnabled ? t('account.notificationsOn') : t('account.notificationsOff')
              }
              left={(props) => <List.Icon {...props} icon="bell-outline" />}
              right={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={handleToggleNotifications}
              accessibilityLabel={`${t('account.notifications')}: ${notificationsEnabled ? t('account.notificationsOn') : t('account.notificationsOff')}`}
              accessibilityHint={t('accessibility.settingsItem')}
              accessibilityRole="button"
            />
            <QuietHoursSettings />
            <List.Item
              title={t('account.language')}
              description={i18n.language === 'pt' ? 'Português' : 'English'}
              left={(props) => <List.Icon {...props} icon="translate" />}
              right={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={handleLanguageToggle}
              accessibilityLabel={`${t('account.language')}: ${i18n.language === 'pt' ? 'Português' : 'English'}`}
              accessibilityHint={t('accessibility.tapToChange')}
              accessibilityRole="button"
              testID="setting-language"
            />
            <List.Item
              title={t('account.theme')}
              description={
                themeMode === 'light'
                  ? t('account.themeLight')
                  : themeMode === 'dark'
                    ? t('account.themeDark')
                    : t('account.themeSystem')
              }
              left={(props) => <List.Icon {...props} icon="brightness-6" />}
              right={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={handleCycleTheme}
              accessibilityLabel={`${t('account.theme')}: ${themeMode === 'light' ? t('account.themeLight') : themeMode === 'dark' ? t('account.themeDark') : t('account.themeSystem')}`}
              accessibilityHint={t('accessibility.tapToChange')}
              accessibilityRole="button"
              testID="setting-theme"
            />
            <List.Item
              title={t('categories.manage')}
              left={(props) => <List.Icon {...props} icon="folder-outline" />}
              right={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => router.push('/(tabs)/tasks')}
              accessibilityLabel={t('categories.manage')}
              accessibilityHint={t('accessibility.tapToOpen')}
              accessibilityRole="button"
            />
          </List.Section>

          <Divider style={{ marginVertical: spacing.md }} />

          {/* Security & Sync */}
          <List.Section>
            {biometricAvailable && (
              <List.Item
                title={t('biometric.title')}
                description={`${biometricType === 'facial' ? t('biometric.faceId') : biometricType === 'fingerprint' ? t('biometric.fingerprint') : t('biometric.iris')} · ${biometricEnabled ? t('biometric.enabled') : t('biometric.disabled')}`}
                left={(props) => <List.Icon {...props} icon="lock-outline" />}
                right={() => (
                  <Switch
                    value={biometricEnabled}
                    onValueChange={(v) => {
                      toggleBiometric(v);
                      hapticSuccess();
                    }}
                    color={colors.primary}
                  />
                )}
              />
            )}
            <List.Item
              title={t('calendarSync.title')}
              description={t('calendarSync.subtitle')}
              left={(props) => <List.Icon {...props} icon="calendar-sync-outline" />}
              right={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={handleCalendarSync}
              disabled={calendarSyncing}
            />
          </List.Section>

          <Divider style={{ marginVertical: spacing.md }} />

          {/* Data & Privacy */}
          <List.Section>
            <List.Item
              title={t('gdpr.exportData')}
              description={t('gdpr.exportDescription')}
              left={(props) => <List.Icon {...props} icon="download-outline" />}
              right={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={handleExportData}
              disabled={isExporting}
            />
            <List.Item
              title={t('account.about')}
              description={`${t('account.version')} 1.0.0`}
              left={(props) => <List.Icon {...props} icon="information-outline" />}
            />
          </List.Section>

          <Divider style={{ marginVertical: spacing.md }} />

          {couple?.status === 'active' && (
            <Button
              mode="text"
              onPress={() => setShowDissolveDialog(true)}
              textColor={colors.error}
              style={{ marginTop: spacing.md }}
              loading={isDissolving}
              disabled={isDissolving}
              accessibilityLabel={t('couple.dissolveCouple', { defaultValue: 'Dissolve couple' })}
              accessibilityRole="button"
            >
              {t('couple.dissolveCouple', { defaultValue: 'Dissolve couple' })}
            </Button>
          )}

          <Button
            mode="text"
            onPress={handleLogout}
            textColor={colors.error}
            style={{ marginTop: spacing.md }}
            accessibilityLabel={t('auth.logout')}
            accessibilityRole="button"
          >
            {t('auth.logout')}
          </Button>

          <Button
            mode="text"
            onPress={() => setShowDeleteDialog(true)}
            textColor={colors.error}
            style={{ marginTop: spacing.sm }}
            loading={isDeleting}
            disabled={isDeleting}
          >
            {t('gdpr.deleteAccount')}
          </Button>

          {/* Delete confirmation dialog */}
          <Portal>
            <Dialog visible={showDeleteDialog} onDismiss={() => setShowDeleteDialog(false)}>
              <Dialog.Title>{t('gdpr.deleteAccount')}</Dialog.Title>
              <Dialog.Content>
                <Paragraph>{t('gdpr.deleteConfirm')}</Paragraph>
              </Dialog.Content>
              <Dialog.Actions>
                <Button onPress={() => setShowDeleteDialog(false)}>{t('common.cancel')}</Button>
                <Button textColor={colors.error} onPress={handleDeleteAccount}>
                  {t('gdpr.deleteConfirmButton')}
                </Button>
              </Dialog.Actions>
            </Dialog>

            <Dialog visible={showDissolveDialog} onDismiss={() => setShowDissolveDialog(false)}>
              <Dialog.Title>
                {t('couple.dissolveCouple', { defaultValue: 'Dissolve couple' })}
              </Dialog.Title>
              <Dialog.Content>
                <Paragraph>
                  {t('couple.dissolveConfirm', {
                    defaultValue:
                      'You and your partner will both lose access to this shared space. Your data will be permanently deleted after 30 days. You can export it from Data & Privacy first.',
                  })}
                </Paragraph>
              </Dialog.Content>
              <Dialog.Actions>
                <Button onPress={() => setShowDissolveDialog(false)}>{t('common.cancel')}</Button>
                <Button
                  textColor={colors.error}
                  onPress={handleDissolveCouple}
                  loading={isDissolving}
                  disabled={isDissolving}
                >
                  {t('couple.dissolveConfirmButton', { defaultValue: 'Dissolve couple' })}
                </Button>
              </Dialog.Actions>
            </Dialog>
          </Portal>
        </ScrollView>
      </View>
    </SwipeableTabView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: spacing.xl, paddingBottom: spacing.scrollBottom },
  profileCard: {
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    ...elevation.sm,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileInfo: {
    marginLeft: spacing.lg,
    flex: 1,
  },
  partnerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(99, 102, 241, 0.1)',
  },
});
