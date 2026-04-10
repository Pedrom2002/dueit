/**
 * Tests for haptics utility - platform-gated haptic feedback wrappers.
 */

import {
  hapticLight,
  hapticMedium,
  hapticHeavy,
  hapticSuccess,
  hapticWarning,
  hapticError,
  hapticSelection,
} from '@/src/utils/haptics';

const mockImpactAsync = jest.fn();
const mockNotificationAsync = jest.fn();
const mockSelectionAsync = jest.fn();

jest.mock('expo-haptics', () => ({
  // Wrap in arrow functions to avoid jest.mock hoisting capturing undefined vars
  impactAsync: (...args: unknown[]) => mockImpactAsync(...args),
  notificationAsync: (...args: unknown[]) => mockNotificationAsync(...args),
  selectionAsync: (...args: unknown[]) => mockSelectionAsync(...args),
  ImpactFeedbackStyle: {
    Light: 'light',
    Medium: 'medium',
    Heavy: 'heavy',
  },
  NotificationFeedbackType: {
    Success: 'success',
    Warning: 'warning',
    Error: 'error',
  },
}));

let mockPlatformOS = 'ios';
jest.mock('react-native', () => ({
  get Platform() {
    return { OS: mockPlatformOS };
  },
}));

describe('haptics', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockPlatformOS = 'ios';
  });

  describe('hapticLight()', () => {
    it('calls Haptics.impactAsync with Light style on iOS', () => {
      hapticLight();
      expect(mockImpactAsync).toHaveBeenCalledTimes(1);
      expect(mockImpactAsync).toHaveBeenCalledWith('light');
    });

    it('is a no-op on web', () => {
      mockPlatformOS = 'web';
      hapticLight();
      expect(mockImpactAsync).not.toHaveBeenCalled();
    });
  });

  describe('hapticMedium()', () => {
    it('calls Haptics.impactAsync with Medium style', () => {
      hapticMedium();
      expect(mockImpactAsync).toHaveBeenCalledWith('medium');
    });

    it('is a no-op on web', () => {
      mockPlatformOS = 'web';
      hapticMedium();
      expect(mockImpactAsync).not.toHaveBeenCalled();
    });
  });

  describe('hapticHeavy()', () => {
    it('calls Haptics.impactAsync with Heavy style', () => {
      hapticHeavy();
      expect(mockImpactAsync).toHaveBeenCalledWith('heavy');
    });

    it('is a no-op on web', () => {
      mockPlatformOS = 'web';
      hapticHeavy();
      expect(mockImpactAsync).not.toHaveBeenCalled();
    });
  });

  describe('hapticSuccess()', () => {
    it('calls Haptics.notificationAsync with Success type', () => {
      hapticSuccess();
      expect(mockNotificationAsync).toHaveBeenCalledWith('success');
    });

    it('is a no-op on web', () => {
      mockPlatformOS = 'web';
      hapticSuccess();
      expect(mockNotificationAsync).not.toHaveBeenCalled();
    });
  });

  describe('hapticWarning()', () => {
    it('calls Haptics.notificationAsync with Warning type', () => {
      hapticWarning();
      expect(mockNotificationAsync).toHaveBeenCalledWith('warning');
    });

    it('is a no-op on web', () => {
      mockPlatformOS = 'web';
      hapticWarning();
      expect(mockNotificationAsync).not.toHaveBeenCalled();
    });
  });

  describe('hapticError()', () => {
    it('calls Haptics.notificationAsync with Error type', () => {
      hapticError();
      expect(mockNotificationAsync).toHaveBeenCalledWith('error');
    });

    it('is a no-op on web', () => {
      mockPlatformOS = 'web';
      hapticError();
      expect(mockNotificationAsync).not.toHaveBeenCalled();
    });
  });

  describe('hapticSelection()', () => {
    it('calls Haptics.selectionAsync', () => {
      hapticSelection();
      expect(mockSelectionAsync).toHaveBeenCalledTimes(1);
    });

    it('is a no-op on web', () => {
      mockPlatformOS = 'web';
      hapticSelection();
      expect(mockSelectionAsync).not.toHaveBeenCalled();
    });
  });

  describe('android platform', () => {
    it('hapticLight calls Haptics on android', () => {
      mockPlatformOS = 'android';
      hapticLight();
      expect(mockImpactAsync).toHaveBeenCalledTimes(1);
    });

    it('hapticSuccess calls Haptics on android', () => {
      mockPlatformOS = 'android';
      hapticSuccess();
      expect(mockNotificationAsync).toHaveBeenCalledTimes(1);
    });
  });

  describe('web platform - all functions are no-ops', () => {
    beforeEach(() => {
      mockPlatformOS = 'web';
    });

    it('no Haptics calls at all on web for any function', () => {
      hapticLight();
      hapticMedium();
      hapticHeavy();
      hapticSuccess();
      hapticWarning();
      hapticError();
      hapticSelection();

      expect(mockImpactAsync).not.toHaveBeenCalled();
      expect(mockNotificationAsync).not.toHaveBeenCalled();
      expect(mockSelectionAsync).not.toHaveBeenCalled();
    });
  });
});
