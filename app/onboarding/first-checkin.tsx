import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, useWindowDimensions, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { EmojiScale } from "@/components/ui/EmojiScale";
import { Colors } from "@/constants/colors";
import { UI_TEXT } from "@/constants/content";
import { useMoodStore } from "@/store/moodStore";
import { useUserStore } from "@/store/userStore";
import type { MoodScore } from "@/types";
import { createId } from "@/utils/id";

/** Renders the final onboarding check-in step. */
export default function FirstCheckInScreen(): JSX.Element {
  const [score, setScore] = useState<MoodScore | null>(null);
  const [note, setNote] = useState<string>("");
  const addEntry = useMoodStore((state) => state.addEntry);
  const completeOnboarding = useUserStore((state) => state.completeOnboarding);
  const { width } = useWindowDimensions();
  const isNarrow = width < 620;

  function finishOnboarding(): void {
    if (score !== null) {
      addEntry({
        id: createId("mood"),
        timestamp: Date.now(),
        score,
        emoji: UI_TEXT.mood.scaleEmojis[score - 1],
        note: note.trim().length > 0 ? note.trim() : null,
        promptId: null,
      });
    }

    completeOnboarding();
    router.replace("/(tabs)");
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.screenContent}>
      <View style={[styles.panel, isNarrow ? styles.panelNarrow : null]}>
        <Text style={styles.kicker}>{UI_TEXT.tabs.mood}</Text>
        <Text style={[styles.title, isNarrow ? styles.titleNarrow : null]}>{UI_TEXT.onboarding.firstCheckInTitle}</Text>
        <Text style={[styles.body, isNarrow ? styles.bodyNarrow : null]}>{UI_TEXT.onboarding.firstCheckInBody}</Text>
      </View>
      <View style={styles.card}>
        <EmojiScale selectedScore={score} onSelect={setScore} />
        <TextInput
          accessibilityLabel={UI_TEXT.mood.notePlaceholder}
          style={styles.note}
          multiline
          onChangeText={setNote}
          placeholder={UI_TEXT.mood.notePlaceholder}
          placeholderTextColor={Colors.grayMed}
          textAlignVertical="top"
          value={note}
        />
        <Button accessibilityLabel={UI_TEXT.common.complete} onPress={finishOnboarding}>
          {UI_TEXT.common.complete}
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  body: {
    color: Colors.navyLight,
    fontSize: 18,
    lineHeight: 28,
    marginTop: 16,
  },
  bodyNarrow: {
    fontSize: 16,
    lineHeight: 25,
  },
  card: {
    alignSelf: "center",
    backgroundColor: Colors.white,
    borderRadius: 8,
    gap: 18,
    marginTop: 24,
    maxWidth: 780,
    padding: 24,
    shadowColor: Colors.navy,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.12,
    shadowRadius: 30,
    width: "100%",
  },
  kicker: {
    color: Colors.warm,
    fontSize: 13,
    fontWeight: "900",
    textTransform: "uppercase",
  },
  note: {
    backgroundColor: Colors.grayLight,
    borderRadius: 8,
    color: Colors.grayDark,
    minHeight: 120,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  panel: {
    alignSelf: "center",
    backgroundColor: Colors.ink,
    borderRadius: 8,
    maxWidth: 920,
    paddingHorizontal: 42,
    paddingVertical: 46,
    width: "100%",
  },
  panelNarrow: {
    paddingHorizontal: 24,
    paddingVertical: 30,
  },
  screen: {
    backgroundColor: Colors.mist,
    flex: 1,
  },
  screenContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
  },
  title: {
    color: Colors.white,
    fontSize: 48,
    fontWeight: "900",
    lineHeight: 54,
    marginTop: 12,
  },
  titleNarrow: {
    fontSize: 34,
    lineHeight: 40,
  },
});
