import { Link, Stack, useRouter } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme, Button } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { colors, spacing } from '@/src/theme';

export default function NotFoundScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ title: t('common.notFound') }} />
      <View
        style={[styles.container, { backgroundColor: theme.colors.background }]}
        accessibilityRole="alert"
      >
        <Text variant="displaySmall" style={styles.emoji}>
          🔍
        </Text>
        <Text
          variant="headlineMedium"
          style={{ color: theme.colors.onBackground, textAlign: 'center' }}
          accessibilityRole="header"
        >
          {t('common.notFound')}
        </Text>
        <Text
          variant="bodyLarge"
          style={{
            color: theme.colors.onSurfaceVariant,
            marginTop: spacing.sm,
            textAlign: 'center',
          }}
        >
          {t('errors.generic')}
        </Text>
        <Button
          mode="contained"
          onPress={() => router.replace('/')}
          style={styles.button}
          accessibilityLabel={t('common.backHome')}
        >
          {t('common.backHome')}
        </Button>
        <Link href="/" style={styles.link}>
          <Text variant="bodyMedium" style={{ color: colors.primary }}>
            {t('common.backHome')}
          </Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  emoji: { fontSize: 48, marginBottom: spacing.lg },
  button: { marginTop: spacing.xl, borderRadius: 12 },
  link: { marginTop: spacing.lg, paddingVertical: spacing.lg },
});
