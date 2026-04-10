import React, { useState } from 'react';
import { View, StyleSheet, Share } from 'react-native';
import { Text, Button, TextInput, useTheme, Card, ActivityIndicator } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import { useCouple } from '@/src/hooks/useCouple';
import { useAuthStore, selectCouple } from '@/src/stores/authStore';
import { formatInviteCode, cleanInviteCode } from '@/src/utils/inviteCode';
import { colors, spacing } from '@/src/theme';

type PairingMode = 'choose' | 'create' | 'join';

export default function PairingScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const router = useRouter();
  const couple = useAuthStore(selectCouple);
  const { createCouple, joinCouple } = useCouple();

  const [mode, setMode] = useState<PairingMode>('choose');
  const [joinCode, setJoinCode] = useState('');
  const [error, setError] = useState('');

  const handleCreateSpace = async () => {
    setError('');
    try {
      await createCouple.mutateAsync();
      setMode('create');
    } catch {
      setError(t('common.error'));
    }
  };

  const handleJoinSpace = async () => {
    setError('');
    const cleaned = cleanInviteCode(joinCode);
    if (cleaned.length !== 12) {
      setError(t('pairing.invalidCode'));
      return;
    }
    try {
      await joinCouple.mutateAsync(cleaned);
      router.replace('/(tabs)');
    } catch (e) {
      const msg = (e as Error).message;
      if (msg === 'ALREADY_PAIRED') setError(t('pairing.alreadyPaired'));
      else if (msg === 'SELF_PAIR') setError(t('pairing.invalidCode'));
      else setError(t('pairing.invalidCode'));
    }
  };

  const handleShare = () => {
    if (!couple?.inviteCode) return;
    Share.share({
      message: `${t('pairing.shareVia')} ${formatInviteCode(couple.inviteCode)}`,
    });
  };

  const handleSkip = async () => {
    // Prevent double-click race condition
    if (createCouple.isPending) return;
    // Auto-create a solo couple so the user can start adding tasks
    if (!couple) {
      try {
        await createCouple.mutateAsync();
        // Wait for onSuccess to set couple in store, then the AuthGate will redirect
        return;
      } catch {
        // If creation fails, still navigate to tabs
      }
    }
    router.replace('/(tabs)');
  };

  // If couple is already active, go to tabs
  if (couple?.status === 'active') {
    router.replace('/(tabs)');
    return null;
  }

  return (
    <View
      style={[styles.screen, { backgroundColor: theme.colors.background, paddingTop: insets.top }]}
    >
      <View style={styles.content}>
        <Text
          variant="headlineLarge"
          style={{ color: theme.colors.onBackground, textAlign: 'center' }}
          accessibilityRole="header"
        >
          {t('pairing.title')}
        </Text>
        <Text
          variant="bodyLarge"
          style={{
            color: theme.colors.onSurfaceVariant,
            textAlign: 'center',
            marginTop: spacing.sm,
          }}
        >
          {t('pairing.useMode')}
        </Text>

        {mode === 'choose' && (
          <View style={styles.choices}>
            <Button
              mode="contained"
              onPress={handleCreateSpace}
              loading={createCouple.isPending}
              style={styles.choiceButton}
              contentStyle={styles.choiceContent}
              icon="plus-circle"
              accessibilityRole="button"
              accessibilityLabel={t('pairing.createSpace')}
            >
              {t('pairing.createSpace')}
            </Button>
            <Button
              mode="outlined"
              onPress={() => setMode('join')}
              style={styles.choiceButton}
              contentStyle={styles.choiceContent}
              icon="link-variant"
              accessibilityRole="button"
              accessibilityLabel={t('pairing.joinSpace')}
            >
              {t('pairing.joinSpace')}
            </Button>
            <Button
              mode="text"
              onPress={handleSkip}
              style={{ marginTop: spacing.xl }}
              textColor={theme.colors.onSurfaceVariant}
              accessibilityRole="button"
              accessibilityLabel={t('pairing.skipForNow')}
            >
              {t('pairing.skipForNow')}
            </Button>
          </View>
        )}

        {mode === 'create' && couple?.inviteCode && (
          <View style={styles.choices}>
            <Card
              style={[styles.codeCard, { backgroundColor: theme.colors.surface }]}
              mode="elevated"
            >
              <Card.Content style={{ alignItems: 'center' }}>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                  {t('pairing.yourCode')}
                </Text>
                <Text
                  variant="headlineMedium"
                  style={{
                    color: colors.primary,
                    marginTop: spacing.md,
                    letterSpacing: 4,
                    fontWeight: '700',
                  }}
                  accessibilityLabel={t('accessibility.inviteCodeDisplay', {
                    code: formatInviteCode(couple.inviteCode),
                  })}
                >
                  {formatInviteCode(couple.inviteCode)}
                </Text>
                <Text
                  variant="bodySmall"
                  style={{ color: theme.colors.onSurfaceVariant, marginTop: spacing.md }}
                >
                  {t('pairing.codeExpires')}
                </Text>
              </Card.Content>
            </Card>

            <Button
              mode="contained"
              onPress={handleShare}
              icon="share-variant"
              style={{ marginTop: spacing.lg }}
              accessibilityRole="button"
              accessibilityLabel={t('pairing.shareVia')}
              accessibilityHint={t('accessibility.tapToShare')}
            >
              {t('pairing.shareVia')}
            </Button>

            <Button
              mode="text"
              onPress={handleSkip}
              style={{ marginTop: spacing.lg }}
              textColor={theme.colors.onSurfaceVariant}
            >
              {t('pairing.skipForNow')}
            </Button>

            <Button
              mode="text"
              onPress={() => setMode('choose')}
              style={{ marginTop: spacing.xs }}
              icon="arrow-left"
            >
              {t('common.back')}
            </Button>
          </View>
        )}

        {mode === 'join' && (
          <View style={styles.choices}>
            <TextInput
              label={t('pairing.enterCode')}
              value={joinCode}
              onChangeText={(text) => {
                setJoinCode(cleanInviteCode(text));
                setError('');
              }}
              mode="outlined"
              placeholder={t('pairing.codePlaceholder')}
              autoCapitalize="characters"
              maxLength={12}
              style={{ marginBottom: spacing.lg }}
              outlineColor={theme.colors.outline}
              activeOutlineColor={colors.primary}
              error={!!error}
              accessibilityLabel={t('pairing.enterCode')}
              accessibilityHint={t('accessibility.formRequired')}
            />
            {error ? (
              <Text
                variant="bodySmall"
                style={{ color: colors.error, marginBottom: spacing.md }}
                accessibilityRole="alert"
                accessibilityLiveRegion="assertive"
              >
                {error}
              </Text>
            ) : null}

            <Button
              mode="contained"
              onPress={handleJoinSpace}
              loading={joinCouple.isPending}
              disabled={joinCode.length < 12}
              icon="check"
              accessibilityRole="button"
              accessibilityLabel={t('pairing.joinSpace')}
            >
              {t('pairing.joinSpace')}
            </Button>

            <Button
              mode="text"
              onPress={() => {
                setMode('choose');
                setError('');
                setJoinCode('');
              }}
              style={{ marginTop: spacing.md }}
            >
              {t('common.back')}
            </Button>
          </View>
        )}

        {(createCouple.isPending || joinCouple.isPending) && (
          <ActivityIndicator style={{ marginTop: spacing.lg }} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    flex: 1,
    padding: spacing.xl,
    justifyContent: 'center',
  },
  choices: {
    marginTop: spacing.xxl,
  },
  choiceButton: {
    marginBottom: spacing.md,
    borderRadius: 12,
  },
  choiceContent: {
    paddingVertical: spacing.sm,
  },
  codeCard: {
    borderRadius: 16,
    paddingVertical: spacing.lg,
  },
});
