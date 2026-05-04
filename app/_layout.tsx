import { Stack } from "expo-router";

import { UI_TEXT } from "@/constants/content";

/** Defines the root Expo Router stack. */
export default function RootLayout(): JSX.Element {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="onboarding" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="breathing/[exerciseId]" options={{ title: UI_TEXT.tabs.breathe }} />
    </Stack>
  );
}
