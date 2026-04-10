module.exports = {
  testMatch: [
    '**/__tests__/**/*.test.ts',
    '**/__tests__/**/*.test.tsx',
  ],
  transform: {
    '\\.[jt]sx?$': [
      'babel-jest',
      {
        presets: ['babel-preset-expo'],
        plugins: ['babel-plugin-dynamic-import-node'],
        caller: { name: 'metro', bundler: 'metro', platform: 'ios' },
      },
    ],
  },
  globals: {
    __DEV__: true,
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
    '^@sentry/react-native$': '<rootDir>/__mocks__/@sentry/react-native.js',
    '^react-native-reanimated$': '<rootDir>/__mocks__/react-native-reanimated.js',
    '^react-native-quick-crypto$': '<rootDir>/__mocks__/react-native-quick-crypto.js',
    '^react-native-argon2$': '<rootDir>/__mocks__/react-native-argon2.js',
    '^expo-constants$': '<rootDir>/__mocks__/expo-constants.js',
    '^@shopify/flash-list$': '<rootDir>/__mocks__/@shopify/flash-list.js',
  },
  setupFiles: ['./jest.setup.js'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    'app/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/i18n/**',
    '!src/types/**',
  ],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
  testPathIgnorePatterns: ['/node_modules/', '/e2e/'],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@sentry/react-native|native-base|react-native-svg|@testing-library/react-native|@tanstack/react-query|react-native-paper|react-native-vector-icons|react-native-safe-area-context|react-native-gesture-handler|react-native-screens)/)',
  ],
};
