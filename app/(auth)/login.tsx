import React, { useState, useCallback, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TextInput as RNTextInput,
} from 'react-native';
import { Text, useTheme, TextInput, Button } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import Constants from 'expo-constants';
import { auth } from '@/src/services/firebase';
import { loginSchema } from '@/src/validation/schemas';
import { getAuthErrorMessage } from '@/src/utils/errors';
import { hapticLight, hapticError } from '@/src/utils/haptics';
import { useToastStore } from '@/src/stores/toastStore';
import { colors, spacing, borderRadius } from '@/src/theme';

interface LoginForm {
  email: string;
  password: string;
}

export default function LoginScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [resettingPassword, setResettingPassword] = useState(false);
  const passwordRef = useRef<RNTextInput>(null);
  const showToast = useToastStore((s) => s.show);

  const {
    control,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  // Auto-login in dev mode when DEV_EMAIL and DEV_PASSWORD are set in .env
  const autoLoginAttempted = useRef(false);
  useEffect(() => {
    if (!__DEV__ || autoLoginAttempted.current) return;
    const extra = Constants.expoConfig?.extra ?? {};
    const devEmail = extra.devEmail as string;
    const devPassword = extra.devPassword as string;
    if (devEmail && devPassword) {
      autoLoginAttempted.current = true;
      setLoading(true);
      signInWithEmailAndPassword(auth, devEmail, devPassword).catch((e) => {
        console.log('[DEV] Auto-login failed:', e.message);
        setLoading(false);
      });
    }
  }, []);

  const onSubmit = handleSubmit(async (data) => {
    setServerError('');
    setLoading(true);
    hapticLight();
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
    } catch (e: unknown) {
      hapticError();
      setServerError(getAuthErrorMessage(e, t));
    } finally {
      setLoading(false);
    }
  });

  const handleForgotPassword = useCallback(async () => {
    const email = getValues('email')?.trim();
    if (!email) {
      showToast(t('auth.enterEmailFirst'));
      return;
    }
    setResettingPassword(true);
    try {
      await sendPasswordResetEmail(auth, email);
    } catch {
      // Intentionally show same message for security — prevents user enumeration
    } finally {
      showToast(t('auth.passwordResetSent'), 'success');
      setResettingPassword(false);
    }
  }, [getValues, showToast, t]);

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.colors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        {/* Brand */}
        <View style={styles.header}>
          <View style={[styles.logoCircle, { backgroundColor: colors.primaryLight }]}>
            <Text variant="displaySmall" style={styles.logoText}>
              D
            </Text>
          </View>
          <Text
            variant="headlineLarge"
            style={[styles.brandName, { color: theme.colors.onBackground }]}
          >
            Dueit
          </Text>
          <Text
            variant="bodyLarge"
            style={{ color: theme.colors.onSurfaceVariant, marginTop: spacing.xs }}
          >
            {t('auth.loginSubtitle')}
          </Text>
        </View>

        <View style={styles.form}>
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                label={t('auth.email')}
                value={value}
                onChangeText={(v) => {
                  onChange(v);
                  if (serverError) setServerError('');
                }}
                onBlur={onBlur}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                autoFocus
                returnKeyType="next"
                onSubmitEditing={() => passwordRef.current?.focus()}
                mode="outlined"
                style={styles.input}
                outlineStyle={styles.inputOutline}
                error={!!errors.email}
                accessibilityLabel={t('auth.email')}
                accessibilityHint={t('accessibility.formRequired')}
                testID="login-email"
              />
            )}
          />
          {errors.email && (
            <Text
              variant="bodySmall"
              style={styles.errorText}
              accessibilityRole="alert"
              accessibilityLiveRegion="assertive"
            >
              {t(errors.email.message ?? 'common.error')}
            </Text>
          )}

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                ref={passwordRef}
                label={t('auth.password')}
                value={value}
                onChangeText={(v) => {
                  onChange(v);
                  if (serverError) setServerError('');
                }}
                onBlur={onBlur}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoComplete="password"
                returnKeyType="go"
                onSubmitEditing={onSubmit}
                mode="outlined"
                style={styles.input}
                outlineStyle={styles.inputOutline}
                error={!!errors.password}
                accessibilityLabel={t('auth.password')}
                accessibilityHint={t('accessibility.formRequired')}
                testID="login-password"
                right={
                  <TextInput.Icon
                    icon={showPassword ? 'eye-off' : 'eye'}
                    onPress={() => setShowPassword(!showPassword)}
                    accessibilityLabel={
                      showPassword
                        ? t('accessibility.hidePassword')
                        : t('accessibility.showPassword')
                    }
                  />
                }
              />
            )}
          />
          {errors.password && (
            <Text
              variant="bodySmall"
              style={styles.errorText}
              accessibilityRole="alert"
              accessibilityLiveRegion="assertive"
            >
              {t(errors.password.message ?? 'common.error')}
            </Text>
          )}

          {serverError ? (
            <Text
              variant="bodySmall"
              style={[styles.errorText, { marginBottom: spacing.md }]}
              accessibilityRole="alert"
              accessibilityLiveRegion="assertive"
            >
              {serverError}
            </Text>
          ) : null}

          <Button
            mode="contained"
            onPress={onSubmit}
            loading={loading}
            disabled={loading}
            style={styles.button}
            contentStyle={styles.buttonContent}
            labelStyle={styles.buttonLabel}
            buttonColor={colors.primary}
            accessibilityRole="button"
            accessibilityLabel={t('auth.login')}
            testID="login-submit"
          >
            {t('auth.login')}
          </Button>

          <Button
            mode="text"
            onPress={handleForgotPassword}
            loading={resettingPassword}
            disabled={resettingPassword || loading}
            textColor={theme.colors.onSurfaceVariant}
            compact
            testID="login-forgot-password"
          >
            {t('auth.forgotPassword')}
          </Button>

          <Link href="/(auth)/register" asChild>
            <Button mode="text" textColor={colors.primary}>
              {t('auth.noAccount')}
            </Button>
          </Link>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  container: { flex: 1, justifyContent: 'center', padding: spacing.xxl },
  header: { alignItems: 'center', marginBottom: spacing.xxxl },
  logoCircle: {
    width: 72,
    height: 72,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  logoText: {
    color: colors.primary,
    fontWeight: '800',
    fontSize: 32,
  },
  brandName: {
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  form: { width: '100%' },
  input: { marginBottom: spacing.md },
  inputOutline: { borderRadius: borderRadius.md },
  button: {
    marginTop: spacing.sm,
    marginBottom: spacing.md,
    borderRadius: borderRadius.md,
  },
  buttonContent: { paddingVertical: 4 },
  buttonLabel: { fontWeight: '600', fontSize: 16, letterSpacing: 0.2 },
  errorText: { color: colors.error, marginTop: -spacing.sm, marginBottom: spacing.sm },
});
