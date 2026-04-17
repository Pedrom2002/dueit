import { useEffect } from 'react';
import { View, StyleSheet, Pressable, Text } from 'react-native';
import { useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useBiometricLock } from '@/src/hooks/useBiometricLock';

/**
 * True gate: while `isLocked && isEnabled`, children are NOT rendered,
 * so no sensitive screens or mutations can be invoked — not even via
 * deep link. The lock overlay prompts for Face ID / fingerprint.
 */
export function BiometricLockGate({ children }: { children: React.ReactNode }) {
  const { isLocked, isEnabled, authenticate, biometricType } = useBiometricLock();
  const theme = useTheme();
  const { t } = useTranslation();

  useEffect(() => {
    if (isLocked && isEnabled) {
      void authenticate();
    }
  }, [isLocked, isEnabled, authenticate]);

  if (!isEnabled || !isLocked) {
    return <>{children}</>;
  }

  const label =
    biometricType === 'facial'
      ? t('biometric.unlockFaceId', { defaultValue: 'Unlock with Face ID' })
      : biometricType === 'iris'
        ? t('biometric.unlockIris', { defaultValue: 'Unlock with iris' })
        : t('biometric.unlockFingerprint', { defaultValue: 'Unlock with fingerprint' });

  return (
    <View
      accessibilityViewIsModal
      style={[styles.overlay, { backgroundColor: theme.colors.background }]}
    >
      <Text accessibilityRole="header" style={[styles.title, { color: theme.colors.onBackground }]}>
        Dueit
      </Text>
      <Text style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}>
        {t('biometric.appLocked', { defaultValue: 'This app is locked.' })}
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={() => void authenticate()}
        style={[styles.button, { backgroundColor: theme.colors.primary }]}
      >
        <Text style={[styles.buttonText, { color: theme.colors.onPrimary }]}>{label}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    marginBottom: 32,
  },
  button: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
