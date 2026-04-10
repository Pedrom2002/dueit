import React, { useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { Modal, Portal, Text, TextInput, Button, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { cleanInviteCode } from '@/src/utils/inviteCode';
import {
  deriveKeyForVersion,
  validateKeyVerifier,
  storeKey,
  type KdfVersion,
} from '@/src/services/cryptoService';
import { colors, spacing, borderRadius } from '@/src/theme';

interface KeyRecoveryModalProps {
  visible: boolean;
  coupleSalt: string;
  keyVerifier: string;
  coupleId: string;
  kdfVersion?: KdfVersion;
  onDismiss: () => void;
  onKeyRestored: () => void;
}

export default function KeyRecoveryModal({
  visible,
  coupleSalt,
  keyVerifier,
  coupleId,
  kdfVersion = 1,
  onDismiss,
  onKeyRestored,
}: KeyRecoveryModalProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRestore = useCallback(async () => {
    setError('');
    const cleaned = cleanInviteCode(code);
    if (cleaned.length !== 12) {
      setError(t('pairing.invalidCode'));
      return;
    }

    setLoading(true);
    try {
      const key = await deriveKeyForVersion(cleaned, coupleSalt, kdfVersion);
      if (validateKeyVerifier(keyVerifier, key)) {
        storeKey(coupleId, key);
        onKeyRestored();
      } else {
        setError(t('encryption.invalidKey'));
      }
    } catch {
      setError(t('encryption.invalidKey'));
    } finally {
      setLoading(false);
    }
  }, [code, coupleSalt, keyVerifier, coupleId, kdfVersion, onKeyRestored, t]);

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={[styles.container, { backgroundColor: theme.colors.surface }]}
      >
        <Text variant="titleLarge" style={[styles.title, { color: theme.colors.onSurface }]}>
          {t('encryption.keyRecoveryTitle')}
        </Text>
        <Text
          variant="bodyMedium"
          style={[styles.description, { color: theme.colors.onSurfaceVariant }]}
        >
          {t('encryption.keyRecoveryDescription')}
        </Text>

        <TextInput
          label={t('encryption.enterInviteCode')}
          value={code}
          onChangeText={(text) => {
            setCode(cleanInviteCode(text));
            setError('');
          }}
          mode="outlined"
          autoCapitalize="characters"
          maxLength={12}
          style={styles.input}
          error={!!error}
          accessibilityLabel={t('encryption.enterInviteCode')}
        />
        {error ? (
          <Text variant="bodySmall" style={styles.errorText} accessibilityRole="alert">
            {error}
          </Text>
        ) : null}

        <Text
          variant="bodySmall"
          style={[styles.warning, { color: theme.colors.onSurfaceVariant }]}
        >
          {t('encryption.skipWarning')}
        </Text>

        <View style={styles.actions}>
          <Button mode="text" onPress={onDismiss} textColor={theme.colors.onSurfaceVariant}>
            {t('encryption.skip')}
          </Button>
          <Button
            mode="contained"
            onPress={handleRestore}
            loading={loading}
            disabled={code.length < 12 || loading}
            buttonColor={colors.primary}
          >
            {t('encryption.restoreKey')}
          </Button>
        </View>
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: spacing.xl,
    padding: spacing.xl,
    borderRadius: borderRadius.lg,
  },
  title: {
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  description: {
    marginBottom: spacing.lg,
  },
  input: {
    marginBottom: spacing.sm,
  },
  errorText: {
    color: colors.error,
    marginBottom: spacing.sm,
  },
  warning: {
    fontStyle: 'italic',
    marginBottom: spacing.lg,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
