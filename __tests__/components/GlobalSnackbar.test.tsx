/**
 * Tests for GlobalSnackbar logic via toastStore state.
 * Verifies visibility, type-based styling, and dismiss behavior.
 */
import { useToastStore } from '@/src/stores/toastStore';
import { colors } from '@/src/theme/colors';

jest.mock('react-native-mmkv', () => ({
  createMMKV: () => ({
    getString: () => null,
    set: jest.fn(),
    remove: jest.fn(),
  }),
}));

describe('GlobalSnackbar logic', () => {
  beforeEach(() => {
    useToastStore.setState({ message: null, type: 'error' });
  });

  it('snackbar is not visible when message is null', () => {
    const { message } = useToastStore.getState();
    const visible = !!message;
    expect(visible).toBe(false);
  });

  it('snackbar is visible when message exists', () => {
    useToastStore.getState().show('Task created!', 'success');
    const { message } = useToastStore.getState();
    const visible = !!message;
    expect(visible).toBe(true);
  });

  it('error type maps to error color', () => {
    useToastStore.getState().show('Something failed');
    const { type } = useToastStore.getState();
    const bgColor = type === 'error' ? colors.error : colors.success;
    expect(bgColor).toBe(colors.error);
  });

  it('success type maps to success color', () => {
    useToastStore.getState().show('Done!', 'success');
    const { type } = useToastStore.getState();
    const bgColor = type === 'error' ? colors.error : colors.success;
    expect(bgColor).toBe(colors.success);
  });

  it('dismiss clears message', () => {
    useToastStore.getState().show('Test message');
    expect(useToastStore.getState().message).toBe('Test message');

    useToastStore.getState().dismiss();
    expect(useToastStore.getState().message).toBeNull();
  });

  it('show defaults to error type', () => {
    useToastStore.getState().show('Error occurred');
    expect(useToastStore.getState().type).toBe('error');
  });

  it('message content is preserved in store', () => {
    const msg = 'Task updated successfully';
    useToastStore.getState().show(msg, 'success');
    expect(useToastStore.getState().message).toBe(msg);
  });

  it('error and success colors are different', () => {
    expect(colors.error).not.toBe(colors.success);
  });
});
