import React, { useEffect, useState, useCallback } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Modal, Portal, Text, Button, useTheme, Card } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import {
  getOfferings,
  purchasePackage,
  restorePurchases,
} from '@/src/services/subscriptionService';
import { useSubscriptionStore } from '@/src/stores/subscriptionStore';
import { useToastStore } from '@/src/stores/toastStore';
import { colors, spacing, borderRadius, elevation } from '@/src/theme';

interface PaywallProps {
  visible: boolean;
  feature?: string;
  onDismiss: () => void;
}

const PRO_FEATURES = [
  { icon: 'robot-outline' as const, key: 'paywall.featureAI' },
  { icon: 'calendar-sync' as const, key: 'paywall.featureCalendar' },
  { icon: 'camera-outline' as const, key: 'paywall.featurePhoto' },
  { icon: 'palette-outline' as const, key: 'paywall.featureThemes' },
  { icon: 'lock-outline' as const, key: 'paywall.featureBiometric' },
  { icon: 'microphone-outline' as const, key: 'paywall.featureVoice' },
];

export function Paywall({ visible, feature, onDismiss }: PaywallProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const showToast = useToastStore((s) => s.show);
  const refresh = useSubscriptionStore((s) => s.refresh);
  const [offerings, setOfferings] = useState<
    { id: string; title: string; price: string; description: string }[]
  >([]);
  const [isPurchasing, setIsPurchasing] = useState(false);

  useEffect(() => {
    if (visible && offerings.length === 0) {
      getOfferings()
        .then(setOfferings)
        .catch(() => {});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only fetch when visible and not yet loaded
  }, [visible]);

  const handlePurchase = useCallback(
    async (packageId: string) => {
      try {
        setIsPurchasing(true);
        await purchasePackage(packageId);
        await refresh();
        showToast(t('paywall.purchaseSuccess'), 'success');
        onDismiss();
      } catch {
        showToast(t('paywall.purchaseFailed'));
      } finally {
        setIsPurchasing(false);
      }
    },
    [refresh, showToast, t, onDismiss],
  );

  const handleRestore = useCallback(async () => {
    try {
      setIsPurchasing(true);
      const state = await restorePurchases();
      await refresh();
      if (state.isActive) {
        showToast(t('paywall.restoreSuccess'), 'success');
        onDismiss();
      } else {
        showToast(t('paywall.restoreNone'));
      }
    } catch {
      showToast(t('paywall.restoreFailed'));
    } finally {
      setIsPurchasing(false);
    }
  }, [refresh, showToast, t, onDismiss]);

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={[styles.modal, { backgroundColor: theme.colors.surface }]}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Premium header icon */}
          <View style={styles.headerIcon}>
            <MaterialCommunityIcons name="crown" size={36} color={colors.primary} />
          </View>

          <Text variant="headlineSmall" style={[styles.title, { color: theme.colors.onSurface }]}>
            {t('paywall.title')}
          </Text>

          {feature && (
            <Text
              variant="bodyMedium"
              style={{
                color: theme.colors.onSurfaceVariant,
                marginBottom: spacing.lg,
                textAlign: 'center',
              }}
            >
              {t('paywall.featureRequires', { feature: t(`paywall.feature_${feature}`) })}
            </Text>
          )}

          <Text
            variant="bodyLarge"
            style={{ color: theme.colors.onSurface, marginBottom: spacing.md, textAlign: 'center' }}
          >
            {t('paywall.subtitle')}
          </Text>

          {/* Feature list */}
          <View style={styles.featureList}>
            {PRO_FEATURES.map((f) => (
              <View key={f.key} style={styles.featureRow}>
                <View style={styles.featureIconCircle}>
                  <MaterialCommunityIcons name={f.icon} size={18} color={colors.primary} />
                </View>
                <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
                  {t(f.key)}
                </Text>
              </View>
            ))}
          </View>

          {/* Offerings */}
          {offerings.length > 0 ? (
            <View style={styles.offeringsContainer}>
              {offerings.map((offering) => (
                <Card
                  key={offering.id}
                  style={[styles.offeringCard, { borderColor: colors.primary }]}
                  onPress={() => handlePurchase(offering.id)}
                  mode="outlined"
                >
                  <Card.Content style={styles.offeringContent}>
                    <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
                      {offering.title}
                    </Text>
                    <Text variant="titleLarge" style={{ color: colors.primary, fontWeight: '700' }}>
                      {offering.price}
                    </Text>
                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                      {offering.description}
                    </Text>
                  </Card.Content>
                </Card>
              ))}
            </View>
          ) : (
            <Button
              mode="contained"
              onPress={() => handlePurchase('pro_monthly')}
              buttonColor={colors.primary}
              loading={isPurchasing}
              disabled={isPurchasing}
              style={{ marginTop: spacing.lg, borderRadius: borderRadius.md }}
            >
              {t('paywall.subscribe')}
            </Button>
          )}

          <Button
            mode="text"
            onPress={handleRestore}
            disabled={isPurchasing}
            style={{ marginTop: spacing.md }}
          >
            {t('paywall.restore')}
          </Button>

          <Button mode="text" onPress={onDismiss} style={{ marginTop: spacing.xs }}>
            {t('common.cancel')}
          </Button>
        </ScrollView>
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  modal: {
    margin: spacing.xl,
    padding: spacing.xl,
    borderRadius: borderRadius.xl,
    maxHeight: '85%',
    ...elevation.xl,
  },
  title: {
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  featureList: {
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  featureIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
  offeringsContainer: {
    gap: spacing.md,
  },
  offeringCard: {
    borderWidth: 2,
    borderRadius: borderRadius.lg,
    ...elevation.sm,
  },
  offeringContent: {
    alignItems: 'center',
    gap: 4,
  },
});
