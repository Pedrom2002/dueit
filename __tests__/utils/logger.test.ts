/**
 * Tests for the centralized logger utility.
 */

describe('logger', () => {
  const originalLog = console.log;
  const originalWarn = console.warn;
  const originalError = console.error;

  beforeEach(() => {
    console.log = jest.fn();
    console.warn = jest.fn();
    console.error = jest.fn();
    jest.resetModules();
  });

  afterAll(() => {
    console.log = originalLog;
    console.warn = originalWarn;
    console.error = originalError;
  });

  describe('DEV mode', () => {
    it('logger.info calls console.log in dev', () => {
      const { logger } = require('@/src/utils/logger');
      logger.info('test message');
      expect(console.log).toHaveBeenCalledTimes(1);
      expect((console.log as jest.Mock).mock.calls[0][0]).toContain('[INFO]');
      expect((console.log as jest.Mock).mock.calls[0][0]).toContain('test message');
    });

    it('logger.info includes context', () => {
      const { logger } = require('@/src/utils/logger');
      logger.info('test', { userId: '123' });
      expect((console.log as jest.Mock).mock.calls[0][0]).toContain('"userId":"123"');
    });

    it('logger.warn calls console.warn in dev', () => {
      const { logger } = require('@/src/utils/logger');
      logger.warn('warning message');
      expect(console.warn).toHaveBeenCalledTimes(1);
      expect((console.warn as jest.Mock).mock.calls[0][0]).toContain('[WARN]');
    });

    it('logger.warn with Error object extracts errorMessage', () => {
      const { logger } = require('@/src/utils/logger');
      logger.warn('warn with error', new Error('some error'));
      const output = (console.warn as jest.Mock).mock.calls[0][0];
      expect(output).toContain('some error');
    });

    it('logger.warn with context object passes it through', () => {
      const { logger } = require('@/src/utils/logger');
      logger.warn('warn with context', { detail: 'info' });
      const output = (console.warn as jest.Mock).mock.calls[0][0];
      expect(output).toContain('"detail":"info"');
    });

    it('logger.warn with non-object/non-Error wraps in detail', () => {
      const { logger } = require('@/src/utils/logger');
      logger.warn('warn with string', 'some string detail');
      const output = (console.warn as jest.Mock).mock.calls[0][0];
      expect(output).toContain('"detail":"some string detail"');
    });

    it('logger.warn with no context works correctly', () => {
      const { logger } = require('@/src/utils/logger');
      logger.warn('just a warning');
      const output = (console.warn as jest.Mock).mock.calls[0][0];
      expect(output).toContain('[WARN]');
      expect(output).toContain('just a warning');
    });

    it('logger.error calls console.error in dev', () => {
      const { logger } = require('@/src/utils/logger');
      logger.error('error message', new Error('test error'));
      expect(console.error).toHaveBeenCalledTimes(1);
      const output = (console.error as jest.Mock).mock.calls[0][0];
      expect(output).toContain('[ERROR]');
      expect(output).toContain('error message');
      expect(output).toContain('test error');
    });

    it('logger.error handles non-Error values', () => {
      const { logger } = require('@/src/utils/logger');
      logger.error('failed', 'string error');
      const output = (console.error as jest.Mock).mock.calls[0][0];
      expect(output).toContain('string error');
    });

    it('logger.error handles undefined error', () => {
      const { logger } = require('@/src/utils/logger');
      logger.error('something failed');
      expect(console.error).toHaveBeenCalledTimes(1);
    });

    it('logger.error includes context in output', () => {
      const { logger } = require('@/src/utils/logger');
      logger.error('failed op', new Error('oops'), { taskId: 'task-1' });
      const output = (console.error as jest.Mock).mock.calls[0][0];
      expect(output).toContain('"taskId":"task-1"');
    });
  });

  describe('production mode (non-DEV)', () => {
    let originalDev: boolean;

    beforeEach(() => {
      originalDev = (global as any).__DEV__;
      (global as any).__DEV__ = false;
    });

    afterEach(() => {
      (global as any).__DEV__ = originalDev;
    });

    it('logger.info sends breadcrumb to Sentry in production', () => {
      const mockAddBreadcrumb = jest.fn();
      jest.doMock('@/src/utils/sentry', () => ({
        sentry: {
          addBreadcrumb: mockAddBreadcrumb,
          captureException: jest.fn(),
          captureMessage: jest.fn(),
        },
      }));

      const { logger } = require('@/src/utils/logger');
      logger.info('prod info', { userId: '123' });

      expect(console.log).not.toHaveBeenCalled();
      expect(mockAddBreadcrumb).toHaveBeenCalledWith({
        category: 'app',
        message: 'prod info',
        level: 'info',
        data: { userId: '123' },
      });
    });

    it('logger.info does nothing when Sentry is null in production', () => {
      jest.doMock('@/src/utils/sentry', () => ({
        sentry: null,
      }));

      const { logger } = require('@/src/utils/logger');
      logger.info('prod info no sentry');

      expect(console.log).not.toHaveBeenCalled();
    });

    it('logger.warn sends captureMessage to Sentry in production', () => {
      const mockCaptureMessage = jest.fn();
      jest.doMock('@/src/utils/sentry', () => ({
        sentry: {
          addBreadcrumb: jest.fn(),
          captureException: jest.fn(),
          captureMessage: mockCaptureMessage,
        },
      }));

      const { logger } = require('@/src/utils/logger');
      logger.warn('prod warning', { detail: 'context' });

      expect(console.warn).not.toHaveBeenCalled();
      expect(mockCaptureMessage).toHaveBeenCalledWith('prod warning', {
        level: 'warning',
        extra: { detail: 'context' },
      });
    });

    it('logger.error sends captureException to Sentry for Error objects', () => {
      const mockCaptureException = jest.fn();
      jest.doMock('@/src/utils/sentry', () => ({
        sentry: {
          addBreadcrumb: jest.fn(),
          captureException: mockCaptureException,
          captureMessage: jest.fn(),
        },
      }));

      const { logger } = require('@/src/utils/logger');
      const error = new Error('prod error');
      logger.error('something broke', error, { taskId: 'task-1' });

      expect(console.error).not.toHaveBeenCalled();
      expect(mockCaptureException).toHaveBeenCalledWith(error, {
        extra: { message: 'something broke', taskId: 'task-1' },
      });
    });

    it('logger.error sends captureMessage to Sentry for non-Error values', () => {
      const mockCaptureMessage = jest.fn();
      jest.doMock('@/src/utils/sentry', () => ({
        sentry: {
          addBreadcrumb: jest.fn(),
          captureException: jest.fn(),
          captureMessage: mockCaptureMessage,
        },
      }));

      const { logger } = require('@/src/utils/logger');
      logger.error('string error happened', 'string-err', { context: 'test' });

      expect(console.error).not.toHaveBeenCalled();
      expect(mockCaptureMessage).toHaveBeenCalledWith('string error happened', {
        level: 'error',
        extra: { context: 'test', errorMessage: 'string-err' },
      });
    });

    it('logger.error does nothing when Sentry is null in production', () => {
      jest.doMock('@/src/utils/sentry', () => ({
        sentry: null,
      }));

      const { logger } = require('@/src/utils/logger');
      logger.error('prod error no sentry', new Error('test'));

      expect(console.error).not.toHaveBeenCalled();
    });

    it('logger.warn does nothing when Sentry is null in production', () => {
      jest.doMock('@/src/utils/sentry', () => ({
        sentry: null,
      }));

      const { logger } = require('@/src/utils/logger');
      logger.warn('prod warn no sentry');

      expect(console.warn).not.toHaveBeenCalled();
    });
  });
});
