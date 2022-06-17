module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  env: {
    production: {
        plugins: ['transform-remove-console'],
    },
},
  plugins: [
    [
      'babel-plugin-root-import',
      {
        paths: [
          { rootPathPrefix: '@/', rootPathSuffix: './pages' },
          { rootPathPrefix: '@usehooks', rootPathSuffix: './pages/usehooks' },
          { rootPathPrefix: '@components', rootPathSuffix: './pages/components' },
          { rootPathPrefix: '@config', rootPathSuffix: './pages/config' },
          { rootPathPrefix: '@utils', rootPathSuffix: './utils.js' },
          { rootPathPrefix: '@size', rootPathSuffix: './size.js' },
          { rootPathPrefix: '@imgs', rootPathSuffix: './imgs' },
        ],
      },
    ],
  ],
};
