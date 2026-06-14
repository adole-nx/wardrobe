// babel-preset-expo already wires the Reanimated/Worklets plugin and React
// Compiler internally (do NOT add react-native-reanimated/plugin manually — it
// would duplicate and error). We only add NativeWind's jsxImportSource + preset.
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
      'nativewind/babel',
    ],
  };
};
