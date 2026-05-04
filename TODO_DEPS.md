# Dependency Notes

- `victory-native`: Deferred until the real mood chart is implemented. npm currently resolves its Skia peer to a React 19-only version, which conflicts with Expo SDK 51's React 18 baseline. Pin compatible `victory-native`, `@shopify/react-native-skia`, and `react-native-gesture-handler` versions when replacing the placeholder chart.
