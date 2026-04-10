import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

/** Light haptic feedback for button presses and selections. */
export function hapticLight(): void {
  if (Platform.OS === 'web') return;
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
}

/** Medium haptic feedback for toggle actions. */
export function hapticMedium(): void {
  if (Platform.OS === 'web') return;
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
}

/** Heavy haptic feedback for destructive actions or thresholds. */
export function hapticHeavy(): void {
  if (Platform.OS === 'web') return;
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
}

/** Success haptic feedback for task completion. */
export function hapticSuccess(): void {
  if (Platform.OS === 'web') return;
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
}

/** Warning haptic feedback. */
export function hapticWarning(): void {
  if (Platform.OS === 'web') return;
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
}

/** Error haptic feedback for failed actions. */
export function hapticError(): void {
  if (Platform.OS === 'web') return;
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
}

/** Selection change haptic (very light). */
export function hapticSelection(): void {
  if (Platform.OS === 'web') return;
  Haptics.selectionAsync();
}
