module.exports = {
  preset: '@react-native/jest-preset',
  transformIgnorePatterns: [
    'node_modules/(?!(?:react-native|@react-native|@react-native-async-storage|@react-native-community/datetimepicker|react-native-vector-icons|react-native-safe-area-context|react-native-linear-gradient)/)',
  ],
  moduleNameMapper: {
    '^@react-native-async-storage/async-storage$':
      '@react-native-async-storage/async-storage/jest',
  },
};
