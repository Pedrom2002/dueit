import { useState, useCallback } from 'react';
import { Platform } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '@/src/services/firebase';
import { logger } from '@/src/utils/logger';

/**
 * Hook for capturing photo proof of task completion.
 * Uses expo-image-picker for camera access and Firebase Storage for upload.
 */
export function usePhotoProof() {
  const [isCapturing, setIsCapturing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  const capturePhoto = useCallback(async (): Promise<string | null> => {
    if (Platform.OS === 'web') return null;

    try {
      setIsCapturing(true);

      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        logger.warn('Camera permission not granted');
        return null;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        quality: 0.7,
        allowsEditing: false,
        aspect: [4, 3],
      });

      if (result.canceled || !result.assets[0]?.uri) return null;

      const uri = result.assets[0].uri;
      setPhotoUri(uri);
      return uri;
    } catch (err) {
      logger.warn('Failed to capture photo', { error: String(err) });
      return null;
    } finally {
      setIsCapturing(false);
    }
  }, []);

  const pickFromGallery = useCallback(async (): Promise<string | null> => {
    try {
      setIsCapturing(true);

      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') return null;

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.7,
        allowsEditing: false,
      });

      if (result.canceled || !result.assets[0]?.uri) return null;

      const uri = result.assets[0].uri;
      setPhotoUri(uri);
      return uri;
    } catch (err) {
      logger.warn('Failed to pick photo', { error: String(err) });
      return null;
    } finally {
      setIsCapturing(false);
    }
  }, []);

  const uploadPhoto = useCallback(
    async (coupleId: string, taskId: string): Promise<string | null> => {
      if (!photoUri) return null;

      // Validate IDs to prevent path traversal/injection
      const safeIdPattern = /^[a-zA-Z0-9_-]{1,128}$/;
      if (!safeIdPattern.test(coupleId) || !safeIdPattern.test(taskId)) {
        logger.warn('Invalid coupleId or taskId for photo upload', { coupleId, taskId });
        return null;
      }

      try {
        setIsUploading(true);
        const response = await fetch(photoUri);
        const blob = await response.blob();

        // Validate file size (max 10MB)
        if (blob.size > 10 * 1024 * 1024) {
          logger.warn('Photo too large for upload', { size: blob.size });
          return null;
        }

        const ext =
          photoUri
            .split('.')
            .pop()
            ?.replace(/[^a-zA-Z0-9]/g, '') ?? 'jpg';
        const path = `couples/${coupleId}/tasks/${taskId}/proof_${Date.now()}.${ext}`;
        const storageRef = ref(storage, path);
        await uploadBytes(storageRef, blob);
        return await getDownloadURL(storageRef);
      } catch (err) {
        logger.warn('Failed to upload photo proof', { error: String(err) });
        return null;
      } finally {
        setIsUploading(false);
      }
    },
    [photoUri],
  );

  const clearPhoto = useCallback(() => {
    setPhotoUri(null);
  }, []);

  return {
    photoUri,
    isCapturing,
    isUploading,
    capturePhoto,
    pickFromGallery,
    uploadPhoto,
    clearPhoto,
  };
}
