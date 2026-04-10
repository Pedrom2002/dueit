import React from 'react';
import { View, StyleSheet, Modal } from 'react-native';
import { Text, Button, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { markRetroPrompted, getPreviousMonthKey } from '@/src/services/retrospectiveService';
import { colors, spacing } from '@/src/theme';

interface RetroPromptModalProps {
  visible: boolean;
  onViewRetro: () => void;
  onDismiss: () => void;
}

export function RetroPromptModal({ visible, onViewRetro, onDismiss }: RetroPromptModalProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const monthKey = getPreviousMonthKey();
  const [year, month] = monthKey.split('-');
  const monthName = new Date(parseInt(year), parseInt(month) - 1).toLocaleString(undefined, {
    month: 'long',
    year: 'numeric',
  });

  const handleView = () => {
    markRetroPrompted();
    onViewRetro();
  };

  const handleDismiss = () => {
    markRetroPrompted();
    onDismiss();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={handleDismiss}>
      <View style={styles.overlay}>
        <View style={[styles.modal, { backgroundColor: theme.colors.surface }]}>
          <Text style={styles.emoji}>📊</Text>
          <Text variant="titleLarge" style={{ color: theme.colors.onSurface, textAlign: 'center' }}>
            {t('retro.promptTitle')}
          </Text>
          <Text
            variant="bodyMedium"
            style={{
              color: theme.colors.onSurfaceVariant,
              textAlign: 'center',
              marginTop: spacing.sm,
            }}
          >
            {t('retro.promptSubtitle', { month: monthName })}
          </Text>
          <View style={styles.actions}>
            <Button
              mode="contained"
              onPress={handleView}
              buttonColor={colors.primary}
              textColor="#fff"
              style={styles.button}
            >
              {t('retro.viewRetro')}
            </Button>
            <Button mode="text" onPress={handleDismiss} textColor={theme.colors.onSurfaceVariant}>
              {t('retro.later')}
            </Button>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  modal: {
    width: '100%',
    maxWidth: 340,
    borderRadius: 24,
    padding: spacing.xl,
    alignItems: 'center',
  },
  emoji: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  actions: {
    marginTop: spacing.lg,
    gap: spacing.sm,
    width: '100%',
  },
  button: {
    borderRadius: 12,
  },
});
