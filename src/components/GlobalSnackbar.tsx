import React from 'react';
import { AccessibilityInfo } from 'react-native';
import { Snackbar } from 'react-native-paper';
import { useToastStore } from '@/src/stores/toastStore';
import { colors } from '@/src/theme';

/** Global snackbar for toast notifications. Announces messages to screen readers via AccessibilityInfo. */
export function GlobalSnackbar() {
  const { message, type, dismiss } = useToastStore();

  React.useEffect(() => {
    if (message) {
      AccessibilityInfo.announceForAccessibility(message);
    }
  }, [message]);

  return (
    <Snackbar
      visible={!!message}
      onDismiss={dismiss}
      duration={3000}
      style={{ backgroundColor: type === 'error' ? colors.error : colors.success }}
      action={{ label: '✕', onPress: dismiss }}
      accessibilityLiveRegion="polite"
    >
      {message ?? ''}
    </Snackbar>
  );
}
