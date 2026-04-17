import { View, StyleSheet, Pressable, Text } from 'react-native';
import { useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useConsentStore } from '@/src/stores/consentStore';

/**
 * First-launch consent banner. Visible at the bottom of the screen until the
 * user taps Accept, Essential only, or Customize.
 */
export function ConsentBanner() {
  const hasDecided = useConsentStore((s) => s.hasDecided);
  const grantAll = useConsentStore((s) => s.grantAll);
  const denyAll = useConsentStore((s) => s.denyAll);
  const theme = useTheme();
  const { t } = useTranslation();

  if (hasDecided) return null;

  return (
    <View
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={[
        styles.container,
        { backgroundColor: theme.colors.elevation.level3, borderColor: theme.colors.outline },
      ]}
    >
      <Text style={[styles.title, { color: theme.colors.onSurface }]}>
        {t('consent.title', { defaultValue: 'Your privacy' })}
      </Text>
      <Text style={[styles.body, { color: theme.colors.onSurfaceVariant }]}>
        {t('consent.body', {
          defaultValue:
            'Dueit uses anonymous crash reports to fix bugs. Optionally, allow usage analytics to help us improve the app. You can change this anytime in Settings.',
        })}
      </Text>
      <View style={styles.row}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('consent.decline', { defaultValue: 'Essential only' })}
          onPress={denyAll}
          style={[styles.button, styles.secondaryButton, { borderColor: theme.colors.outline }]}
        >
          <Text style={[styles.secondaryText, { color: theme.colors.onSurface }]}>
            {t('consent.decline', { defaultValue: 'Essential only' })}
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('consent.accept', { defaultValue: 'Accept all' })}
          onPress={grantAll}
          style={[styles.button, { backgroundColor: theme.colors.primary }]}
        >
          <Text style={[styles.primaryText, { color: theme.colors.onPrimary }]}>
            {t('consent.accept', { defaultValue: 'Accept all' })}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 16,
    padding: 16,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    zIndex: 1000,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  body: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'flex-end',
  },
  button: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  secondaryButton: {
    borderWidth: StyleSheet.hairlineWidth,
  },
  secondaryText: {
    fontSize: 14,
    fontWeight: '600',
  },
  primaryText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
