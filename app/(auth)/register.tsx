import React, { useState, useRef } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { Text, useTheme, TextInput, Button } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@/src/services/firebase';
import { registerSchema } from '@/src/validation/schemas';
import { getAuthErrorMessage } from '@/src/utils/errors';
import { hapticLight, hapticError } from '@/src/utils/haptics';
import { colors, spacing, borderRadius } from '@/src/theme';

interface RegisterForm {
  displayName: string;
  email: string;
  password: string;
}

export default function RegisterScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const emailRef = useRef<any>(null);
  const passwordRef = useRef<any>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { displayName: '', email: '', password: '' },
  });

  const onSubmit = handleSubmit(async (data) => {
    setServerError('');
    setLoading(true);
    hapticLight();
    try {
      const cred = await createUserWithEmailAndPassword(auth, data.email, data.password);
      await updateProfile(cred.user, { displayName: data.displayName });

      try {
        await setDoc(doc(db, 'users', cred.user.uid), {
          id: cred.user.uid,
          email: data.email,
          displayName: data.displayName,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch {
        // Rollback: delete Firebase Auth user if Firestore doc creation fails
        await cred.user.delete();
        throw new Error('FIRESTORE_CREATE_FAILED');
      }
    } catch (e: unknown) {
      hapticError();
      setServerError(getAuthErrorMessage(e, t));
    } finally {
      setLoading(false);
    }
  });

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.colors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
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
            {t('auth.registerSubtitle')}
          </Text>
        </View>

        <View style={styles.form}>
          <Controller
            control={control}
            name="displayName"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                label={t('auth.displayName')}
                value={value}
                onChangeText={(v) => {
                  onChange(v);
                  if (serverError) setServerError('');
                }}
                onBlur={onBlur}
                autoCapitalize="words"
                autoComplete="name"
                autoFocus
                returnKeyType="next"
                onSubmitEditing={() => emailRef.current?.focus()}
                mode="outlined"
                style={styles.input}
                outlineStyle={styles.inputOutline}
                error={!!errors.displayName}
                accessibilityLabel={t('auth.displayName')}
                accessibilityHint={t('accessibility.formRequired')}
                testID="register-name"
              />
            )}
          />
          {errors.displayName && (
            <Text
              variant="bodySmall"
              style={styles.errorText}
              accessibilityRole="alert"
              accessibilityLiveRegion="assertive"
            >
              {t(errors.displayName.message ?? 'common.error')}
            </Text>
          )}

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                ref={emailRef}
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
                returnKeyType="next"
                onSubmitEditing={() => passwordRef.current?.focus()}
                mode="outlined"
                style={styles.input}
                outlineStyle={styles.inputOutline}
                error={!!errors.email}
                accessibilityLabel={t('auth.email')}
                accessibilityHint={t('accessibility.formRequired')}
                testID="register-email"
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
                autoComplete="new-password"
                returnKeyType="go"
                onSubmitEditing={onSubmit}
                mode="outlined"
                style={styles.input}
                outlineStyle={styles.inputOutline}
                error={!!errors.password}
                accessibilityLabel={t('auth.password')}
                accessibilityHint={t('accessibility.formRequired')}
                testID="register-password"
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
            accessibilityLabel={t('auth.register')}
          >
            {t('auth.register')}
          </Button>

          <Link href="/(auth)/login" asChild>
            <Button mode="text" textColor={colors.primary}>
              {t('auth.hasAccount')}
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
