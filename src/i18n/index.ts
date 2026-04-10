/**
 * i18n configuration for Portuguese (pt) and English (en).
 * Reads persisted language preference from uiStore; falls back to device locale.
 * Supports RTL layouts — automatically applies when an RTL language is active.
 */
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { I18nManager } from 'react-native';
import { getLocales } from 'expo-localization';
import { createSafeStorage } from '@/src/utils/storage';
import pt from './pt';
import en from './en';

/** Languages that require right-to-left layout. */
const RTL_LANGUAGES = new Set(['ar', 'he', 'fa', 'ur']);

const deviceLanguage = getLocales()[0]?.languageCode ?? 'pt';

// Read persisted language preference (matches uiStore MMKV key)
const uiStorage = createSafeStorage({ id: 'dueit-ui' });
function getPersistedLanguage(): string | undefined {
  try {
    const raw = uiStorage.getString('ui-store');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.state?.language) return parsed.state.language;
    }
  } catch {
    /* ignore parse errors */
  }
  return undefined;
}

const persistedLang = getPersistedLanguage();
const initialLng = persistedLang ?? (deviceLanguage === 'pt' ? 'pt' : 'en');

/** Apply RTL layout direction based on the active language. */
function applyRTL(language: string) {
  const shouldBeRTL = RTL_LANGUAGES.has(language);
  if (I18nManager.isRTL !== shouldBeRTL) {
    I18nManager.allowRTL(shouldBeRTL);
    I18nManager.forceRTL(shouldBeRTL);
  }
}

i18n.use(initReactI18next).init({
  resources: {
    pt: { translation: pt },
    en: { translation: en },
  },
  lng: initialLng,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
  // Enable i18next pluralization with _one / _other suffixes.
  // Both EN and PT use the same plural rule (one vs other).
  pluralSeparator: '_',
  compatibilityJSON: 'v4',
});

// Apply RTL for initial language and on every language change
applyRTL(initialLng);
i18n.on('languageChanged', applyRTL);

export default i18n;
