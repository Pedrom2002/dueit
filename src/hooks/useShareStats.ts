import { useRef, useCallback } from 'react';
import { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import { logger } from '@/src/utils/logger';

/**
 * Hook that captures a React Native view as PNG and opens the native share sheet.
 */
export function useShareStats() {
  const viewRef = useRef<React.ElementRef<typeof import('react-native').View>>(null);

  const share = useCallback(async () => {
    if (!viewRef.current) return;
    try {
      const uri = await captureRef(viewRef, {
        format: 'png',
        quality: 1,
        result: 'tmpfile',
      });
      await Sharing.shareAsync(uri, {
        mimeType: 'image/png',
        dialogTitle: 'Share stats',
      });
    } catch (err) {
      logger.error('Failed to share stats card', err as Error, {});
    }
  }, []);

  return { viewRef, share };
}
