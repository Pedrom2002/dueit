/**
 * Tests for sentry utility - optional Sentry module loader with graceful fallback.
 *
 * The sentry module uses a top-level try/catch to require @sentry/react-native.
 * We use jest.isolateModules to test both the available and unavailable paths.
 */

describe('sentry utility', () => {
  describe('when @sentry/react-native is available', () => {
    it('sentry is not null', () => {
      jest.isolateModules(() => {
        // The jest moduleNameMapper maps @sentry/react-native to the mock file,
        // which exports a valid mock object. The module-level require will succeed.
        const { sentry } = require('@/src/utils/sentry');
        expect(sentry).not.toBeNull();
      });
    });

    it('sentry exposes an init function', () => {
      jest.isolateModules(() => {
        const { sentry } = require('@/src/utils/sentry');
        expect(typeof sentry.init).toBe('function');
      });
    });

    it('sentry exposes a captureException function', () => {
      jest.isolateModules(() => {
        const { sentry } = require('@/src/utils/sentry');
        expect(typeof sentry.captureException).toBe('function');
      });
    });

    it('sentry exposes a captureMessage function', () => {
      jest.isolateModules(() => {
        const { sentry } = require('@/src/utils/sentry');
        expect(typeof sentry.captureMessage).toBe('function');
      });
    });

    it('sentry exposes an addBreadcrumb function', () => {
      jest.isolateModules(() => {
        const { sentry } = require('@/src/utils/sentry');
        expect(typeof sentry.addBreadcrumb).toBe('function');
      });
    });

    it('sentry exposes a setUser function', () => {
      jest.isolateModules(() => {
        const { sentry } = require('@/src/utils/sentry');
        expect(typeof sentry.setUser).toBe('function');
      });
    });

    it('sentry exposes a wrap function', () => {
      jest.isolateModules(() => {
        const { sentry } = require('@/src/utils/sentry');
        expect(typeof sentry.wrap).toBe('function');
      });
    });
  });

  describe('when @sentry/react-native is unavailable (throws on require)', () => {
    it('sentry is null when the module throws', () => {
      jest.isolateModules(() => {
        jest.mock('@sentry/react-native', () => {
          throw new Error('Module not found: @sentry/react-native');
        });

        const { sentry } = require('@/src/utils/sentry');
        expect(sentry).toBeNull();
      });
    });

    it('sentry module does not throw when @sentry/react-native is missing', () => {
      expect(() => {
        jest.isolateModules(() => {
          jest.mock('@sentry/react-native', () => {
            throw new Error('Cannot find module');
          });
          require('@/src/utils/sentry');
        });
      }).not.toThrow();
    });

    it('loading the sentry module with unavailable package does not crash the app', () => {
      let sentryValue: unknown;
      jest.isolateModules(() => {
        jest.mock('@sentry/react-native', () => {
          throw new Error('Native module not found');
        });
        const mod = require('@/src/utils/sentry');
        sentryValue = mod.sentry;
      });
      expect(sentryValue).toBeNull();
    });
  });

  describe('module shape', () => {
    it('exports a named "sentry" export', () => {
      jest.isolateModules(() => {
        const mod = require('@/src/utils/sentry');
        expect('sentry' in mod).toBe(true);
      });
    });

    it('sentry value is either null or an object', () => {
      jest.isolateModules(() => {
        const { sentry } = require('@/src/utils/sentry');
        expect(sentry === null || typeof sentry === 'object').toBe(true);
      });
    });
  });
});
