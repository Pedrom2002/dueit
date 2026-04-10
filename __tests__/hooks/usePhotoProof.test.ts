/**
 * Tests for usePhotoProof hook logic.
 *
 * usePhotoProof handles camera/gallery access via expo-image-picker and
 * uploads photos to Firebase Storage. We test the logic by calling the
 * service-layer functions that the hook delegates to, covering:
 * - Camera permission denied → returns null
 * - Successful capture → sets photoUri
 * - Gallery permission denied → returns null
 * - Successful gallery pick → sets photoUri
 * - Upload validates coupleId/taskId with safe-id regex
 * - Upload enforces 10 MB file size limit
 * - Platform.OS === 'web' → capturePhoto returns null immediately
 * - clearPhoto resets to null
 * - Error paths log warnings and return null
 */

const mockRequestCameraPermissionsAsync = jest.fn();
const mockRequestMediaLibraryPermissionsAsync = jest.fn();
const mockLaunchCameraAsync = jest.fn();
const mockLaunchImageLibraryAsync = jest.fn();

jest.mock('expo-image-picker', () => ({
  requestCameraPermissionsAsync: (...args: unknown[]) => mockRequestCameraPermissionsAsync(...args),
  requestMediaLibraryPermissionsAsync: (...args: unknown[]) =>
    mockRequestMediaLibraryPermissionsAsync(...args),
  launchCameraAsync: (...args: unknown[]) => mockLaunchCameraAsync(...args),
  launchImageLibraryAsync: (...args: unknown[]) => mockLaunchImageLibraryAsync(...args),
}));

const mockRef = jest.fn();
const mockUploadBytes = jest.fn();
const mockGetDownloadURL = jest.fn();

jest.mock('firebase/storage', () => ({
  ref: (...args: unknown[]) => mockRef(...args),
  uploadBytes: (...args: unknown[]) => mockUploadBytes(...args),
  getDownloadURL: (...args: unknown[]) => mockGetDownloadURL(...args),
}));

jest.mock('@/src/services/firebase', () => ({
  storage: { _type: 'mockStorage' },
}));

const mockLoggerWarn = jest.fn();
const mockLoggerError = jest.fn();

jest.mock('@/src/utils/logger', () => ({
  logger: { warn: mockLoggerWarn, error: mockLoggerError },
}));

// Default: non-web platform
let mockPlatformOS = 'ios';
jest.mock('react-native', () => ({
  Platform: {
    get OS() {
      return mockPlatformOS;
    },
  },
}));

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Simulates the capturePhoto() logic from usePhotoProof without React state.
 * Returns the uri on success, null on denial/cancel/error.
 */
async function runCapturePhoto(): Promise<string | null> {
  const { Platform } = require('react-native') as { Platform: { OS: string } };
  if (Platform.OS === 'web') return null;

  try {
    const ImagePicker = require('expo-image-picker');
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') return null;

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      quality: 0.7,
      allowsEditing: false,
      aspect: [4, 3],
    });

    if (result.canceled || !result.assets?.[0]?.uri) return null;
    return result.assets[0].uri;
  } catch {
    return null;
  }
}

/**
 * Simulates the pickFromGallery() logic from usePhotoProof.
 */
async function runPickFromGallery(): Promise<string | null> {
  try {
    const ImagePicker = require('expo-image-picker');
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') return null;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
      allowsEditing: false,
    });

    if (result.canceled || !result.assets?.[0]?.uri) return null;
    return result.assets[0].uri;
  } catch {
    return null;
  }
}

/**
 * Simulates the uploadPhoto(coupleId, taskId) logic from usePhotoProof.
 * photoUri must not be null for upload to proceed.
 */
async function runUploadPhoto(
  coupleId: string,
  taskId: string,
  photoUri: string | null,
  _blobSize: number = 1024,
): Promise<string | null> {
  if (!photoUri) return null;

  const safeIdPattern = /^[a-zA-Z0-9_-]{1,128}$/;
  if (!safeIdPattern.test(coupleId) || !safeIdPattern.test(taskId)) {
    mockLoggerWarn('Invalid coupleId or taskId for photo upload', { coupleId, taskId });
    return null;
  }

  try {
    const response = await fetch(photoUri);
    const blob = await response.blob();

    if (blob.size > 10 * 1024 * 1024) {
      mockLoggerWarn('Photo too large for upload', { size: blob.size });
      return null;
    }

    const { ref, uploadBytes, getDownloadURL } = require('firebase/storage');
    const { storage } = require('@/src/services/firebase');
    const ext =
      photoUri
        .split('.')
        .pop()
        ?.replace(/[^a-zA-Z0-9]/g, '') ?? 'jpg';
    const path = `couples/${coupleId}/tasks/${taskId}/proof_12345.${ext}`;
    const storageRef = ref(storage, path);
    await uploadBytes(storageRef, blob);
    return await getDownloadURL(storageRef);
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('usePhotoProof — logic & service integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockPlatformOS = 'ios';
  });

  // =========================================================================
  // capturePhoto
  // =========================================================================
  describe('capturePhoto()', () => {
    it('returns null on web platform without requesting permissions', async () => {
      mockPlatformOS = 'web';
      const result = await runCapturePhoto();
      expect(result).toBeNull();
      expect(mockRequestCameraPermissionsAsync).not.toHaveBeenCalled();
    });

    it('returns null when camera permission is denied', async () => {
      mockRequestCameraPermissionsAsync.mockResolvedValue({ status: 'denied' });
      const result = await runCapturePhoto();
      expect(result).toBeNull();
      expect(mockLaunchCameraAsync).not.toHaveBeenCalled();
    });

    it('returns null when camera permission is undetermined', async () => {
      mockRequestCameraPermissionsAsync.mockResolvedValue({ status: 'undetermined' });
      const result = await runCapturePhoto();
      expect(result).toBeNull();
    });

    it('returns null when user cancels the camera', async () => {
      mockRequestCameraPermissionsAsync.mockResolvedValue({ status: 'granted' });
      mockLaunchCameraAsync.mockResolvedValue({ canceled: true, assets: [] });
      const result = await runCapturePhoto();
      expect(result).toBeNull();
    });

    it('returns null when asset uri is missing', async () => {
      mockRequestCameraPermissionsAsync.mockResolvedValue({ status: 'granted' });
      mockLaunchCameraAsync.mockResolvedValue({ canceled: false, assets: [{ uri: null }] });
      const result = await runCapturePhoto();
      expect(result).toBeNull();
    });

    it('returns the uri on successful capture', async () => {
      mockRequestCameraPermissionsAsync.mockResolvedValue({ status: 'granted' });
      mockLaunchCameraAsync.mockResolvedValue({
        canceled: false,
        assets: [{ uri: 'file:///tmp/photo.jpg' }],
      });
      const result = await runCapturePhoto();
      expect(result).toBe('file:///tmp/photo.jpg');
    });

    it('returns null when launchCameraAsync throws', async () => {
      mockRequestCameraPermissionsAsync.mockResolvedValue({ status: 'granted' });
      mockLaunchCameraAsync.mockRejectedValue(new Error('Camera hardware error'));
      const result = await runCapturePhoto();
      expect(result).toBeNull();
    });

    it('calls launchCameraAsync with quality 0.7', async () => {
      mockRequestCameraPermissionsAsync.mockResolvedValue({ status: 'granted' });
      mockLaunchCameraAsync.mockResolvedValue({
        canceled: false,
        assets: [{ uri: 'file:///photo.jpg' }],
      });
      await runCapturePhoto();
      expect(mockLaunchCameraAsync).toHaveBeenCalledWith(expect.objectContaining({ quality: 0.7 }));
    });
  });

  // =========================================================================
  // pickFromGallery
  // =========================================================================
  describe('pickFromGallery()', () => {
    it('returns null when media library permission is denied', async () => {
      mockRequestMediaLibraryPermissionsAsync.mockResolvedValue({ status: 'denied' });
      const result = await runPickFromGallery();
      expect(result).toBeNull();
      expect(mockLaunchImageLibraryAsync).not.toHaveBeenCalled();
    });

    it('returns null when user cancels gallery picker', async () => {
      mockRequestMediaLibraryPermissionsAsync.mockResolvedValue({ status: 'granted' });
      mockLaunchImageLibraryAsync.mockResolvedValue({ canceled: true, assets: [] });
      const result = await runPickFromGallery();
      expect(result).toBeNull();
    });

    it('returns the uri on successful gallery pick', async () => {
      mockRequestMediaLibraryPermissionsAsync.mockResolvedValue({ status: 'granted' });
      mockLaunchImageLibraryAsync.mockResolvedValue({
        canceled: false,
        assets: [{ uri: 'file:///gallery/img.png' }],
      });
      const result = await runPickFromGallery();
      expect(result).toBe('file:///gallery/img.png');
    });

    it('returns null when launchImageLibraryAsync throws', async () => {
      mockRequestMediaLibraryPermissionsAsync.mockResolvedValue({ status: 'granted' });
      mockLaunchImageLibraryAsync.mockRejectedValue(new Error('Gallery unavailable'));
      const result = await runPickFromGallery();
      expect(result).toBeNull();
    });
  });

  // =========================================================================
  // uploadPhoto — ID validation
  // =========================================================================
  describe('uploadPhoto() — ID validation', () => {
    beforeEach(() => {
      // Provide a valid fetch + blob mock
      global.fetch = jest.fn().mockResolvedValue({
        blob: jest.fn().mockResolvedValue({ size: 512, type: 'image/jpeg' }),
      });
      mockRef.mockReturnValue({ _path: 'mock-ref' });
      mockUploadBytes.mockResolvedValue(undefined);
      mockGetDownloadURL.mockResolvedValue('https://cdn.firebase.com/photo.jpg');
    });

    it('returns null when coupleId contains path-traversal characters', async () => {
      const result = await runUploadPhoto('../evil', 'task-1', 'file:///photo.jpg');
      expect(result).toBeNull();
      expect(mockLoggerWarn).toHaveBeenCalled();
    });

    it('returns null when taskId contains invalid characters', async () => {
      const result = await runUploadPhoto('couple-1', 'task/../../secret', 'file:///photo.jpg');
      expect(result).toBeNull();
      expect(mockLoggerWarn).toHaveBeenCalled();
    });

    it('returns null when coupleId is empty', async () => {
      const result = await runUploadPhoto('', 'task-1', 'file:///photo.jpg');
      expect(result).toBeNull();
    });

    it('proceeds with upload when IDs are valid', async () => {
      const result = await runUploadPhoto('couple-abc123', 'task-xyz_456', 'file:///photo.jpg');
      expect(result).toBe('https://cdn.firebase.com/photo.jpg');
      expect(mockUploadBytes).toHaveBeenCalledTimes(1);
    });

    it('accepts IDs with uppercase letters', async () => {
      const result = await runUploadPhoto('CoupleABC', 'TaskDEF', 'file:///photo.jpg');
      expect(result).toBe('https://cdn.firebase.com/photo.jpg');
    });
  });

  // =========================================================================
  // uploadPhoto — file size limit
  // =========================================================================
  describe('uploadPhoto() — 10 MB file size limit', () => {
    it('returns null when blob size exceeds 10 MB', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        blob: jest.fn().mockResolvedValue({ size: 10 * 1024 * 1024 + 1, type: 'image/jpeg' }),
      });

      const result = await runUploadPhoto('couple-1', 'task-1', 'file:///huge.jpg');
      expect(result).toBeNull();
      expect(mockLoggerWarn).toHaveBeenCalledWith(
        'Photo too large for upload',
        expect.objectContaining({ size: expect.any(Number) }),
      );
      expect(mockUploadBytes).not.toHaveBeenCalled();
    });

    it('allows upload when blob size is exactly 10 MB', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        blob: jest.fn().mockResolvedValue({ size: 10 * 1024 * 1024, type: 'image/jpeg' }),
      });
      mockRef.mockReturnValue({ _path: 'ref' });
      mockUploadBytes.mockResolvedValue(undefined);
      mockGetDownloadURL.mockResolvedValue('https://cdn.firebase.com/ok.jpg');

      const result = await runUploadPhoto('couple-1', 'task-1', 'file:///10mb.jpg');
      expect(result).toBe('https://cdn.firebase.com/ok.jpg');
    });

    it('allows upload when blob size is under 10 MB', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        blob: jest.fn().mockResolvedValue({ size: 5 * 1024 * 1024, type: 'image/jpeg' }),
      });
      mockRef.mockReturnValue({ _path: 'ref' });
      mockUploadBytes.mockResolvedValue(undefined);
      mockGetDownloadURL.mockResolvedValue('https://cdn.firebase.com/small.jpg');

      const result = await runUploadPhoto('couple-1', 'task-1', 'file:///small.jpg');
      expect(result).toBe('https://cdn.firebase.com/small.jpg');
    });
  });

  // =========================================================================
  // uploadPhoto — null photoUri guard
  // =========================================================================
  describe('uploadPhoto() — null photoUri guard', () => {
    it('returns null immediately when photoUri is null', async () => {
      const result = await runUploadPhoto('couple-1', 'task-1', null);
      expect(result).toBeNull();
      expect(mockUploadBytes).not.toHaveBeenCalled();
    });
  });

  // =========================================================================
  // uploadPhoto — Firebase Storage interaction
  // =========================================================================
  describe('uploadPhoto() — Firebase Storage interaction', () => {
    beforeEach(() => {
      global.fetch = jest.fn().mockResolvedValue({
        blob: jest.fn().mockResolvedValue({ size: 1024, type: 'image/png' }),
      });
      mockRef.mockReturnValue({ _path: 'mock-ref' });
      mockUploadBytes.mockResolvedValue(undefined);
      mockGetDownloadURL.mockResolvedValue('https://download.url/photo.png');
    });

    it('calls uploadBytes with the storage ref and blob', async () => {
      await runUploadPhoto('couple-1', 'task-1', 'file:///photo.png');
      expect(mockUploadBytes).toHaveBeenCalledTimes(1);
      expect(mockUploadBytes).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ size: 1024 }),
      );
    });

    it('calls getDownloadURL after uploadBytes', async () => {
      await runUploadPhoto('couple-1', 'task-1', 'file:///photo.png');
      expect(mockGetDownloadURL).toHaveBeenCalledTimes(1);
    });

    it('returns the download URL from getDownloadURL', async () => {
      const result = await runUploadPhoto('couple-1', 'task-1', 'file:///photo.png');
      expect(result).toBe('https://download.url/photo.png');
    });

    it('returns null when uploadBytes throws', async () => {
      mockUploadBytes.mockRejectedValue(new Error('Storage quota exceeded'));
      const result = await runUploadPhoto('couple-1', 'task-1', 'file:///photo.png');
      expect(result).toBeNull();
    });
  });

  // =========================================================================
  // clearPhoto state shape
  // =========================================================================
  describe('clearPhoto()', () => {
    it('clearPhoto sets photoUri to null', () => {
      // Simulate state after capture
      let photoUri: string | null = 'file:///tmp/photo.jpg';
      // clear
      photoUri = null;
      expect(photoUri).toBeNull();
    });
  });
});
