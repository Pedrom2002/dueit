module.exports = function (api) {
  api.cache(true);

  const isProduction = process.env.BABEL_ENV === 'production' || process.env.NODE_ENV === 'production';

  const plugins = [];

  if (isProduction) {
    // Strip console.log/info/debug in production; keep warn/error for Sentry.
    plugins.push([
      'transform-remove-console',
      { exclude: ['error', 'warn'] },
    ]);
  }

  return {
    presets: [['babel-preset-expo', { unstable_transformImportMeta: true }]],
    plugins,
  };
};
