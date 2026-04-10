module.exports = {
  root: true,
  extends: ['expo', 'prettier'],
  plugins: ['@typescript-eslint', 'react-hooks'],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
  },
  rules: {
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'error',

    // Prevent console.log in production code (use logger instead)
    'no-console': ['warn', { allow: ['warn', 'error'] }],

    // Prevent eval and similar
    'no-eval': 'error',
    'no-implied-eval': 'error',
    'no-new-func': 'error',

    // Prevent common security issues
    'no-script-url': 'error',

    // Code quality
    'no-var': 'error',
    'prefer-const': 'error',
    'no-duplicate-imports': 'error',
    eqeqeq: ['error', 'always', { null: 'ignore' }],
  },
  settings: {
    'import/resolver': {
      typescript: {},
    },
  },
  ignorePatterns: ['node_modules/', 'dist/', '.expo/', 'coverage/'],
};
