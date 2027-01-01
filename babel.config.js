module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json', '.svg', '.png'],
        alias: {
          '@assets': './src/assets',
          '@components': './src/components',
          '@core': './src/core',
          '@features': './src/features',
          '@model': './src/model',
        },
      },
    ],
    // Required by react-native-reanimated 4. Must stay last in the list.
    'react-native-worklets/plugin',
  ],
};
