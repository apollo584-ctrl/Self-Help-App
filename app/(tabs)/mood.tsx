import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { MoodEntryRow } from "@/components/mood/MoodEntryRow";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmojiScale } from "@/components/ui/EmojiScale";
import { Page, PageHeader } from "@/components/ui/Page";
import { Colors } from "@/constants/colors";
import { JOURNAL_PROMPTS, UI_TEXT } from "@/constants/content";
import { useMoodStore } from "@/store/moodStore";
import type { MoodScore } from "@/types";
import { createId } from "@/utils/id";

const BAR_HEIGHTS: Record<MoodScore, number> = {
  1: 28,
  2: 48,
  3: 72,
  4: 104,
  5: 132,
};

/** Renders mood check-in, trend, and history. */
export default function MoodScreen(): JSX.Element {
  const [selectedScore, setSelectedScore] = useState<MoodScore | null>(null);
  const [note, setNote] = useState<string>("");
  const [promptVisible, setPromptVisible] = useState<boolean>(true);
  const [rangeIndex, setRangeIndex] = useState<number>(0);
  const entries = useMoodStore((state) => state.entries);
  const addEntry = useMoodStore((state) => state.addEntry);
  const prompt = useMemo(() => JOURNAL_PROMPTS[new Date().getDate() % JOURNAL_PROMPTS.length], []);
  const chartEntries = entries.slice(0, rangeIndex === 0 ? 7 : rangeIndex === 1 ? 30 : 90).reverse();

  function saveMood(): void {
    if (selectedScore === null) {
      return;
    }

    addEntry({
      id: createId("mood"),
      timestamp: Date.now(),
      score: selectedScore,
      emoji: UI_TEXT.mood.scaleEmojis[selectedScore - 1],
      note: note.trim().length > 0 ? note.trim() : null,
      promptId: promptVisible ? prompt.id : null,
    });
    setSelectedScore(null);
    setNote("");
  }

  return (
    <Page>
      <PageHeader eyebrow={UI_TEXT.tabs.mood} title={UI_TEXT.mood.title} body={prompt.text} />
      <Card>
        <EmojiScale selectedScore={selectedScore} onSelect={setSelectedScore} />
        <TextInput
          accessibilityLabel={UI_TEXT.mood.notePlaceholder}
          multiline
          onChangeText={setNote}
          placeholder={UI_TEXT.mood.notePlaceholder}
          placeholderTextColor={Colors.grayMed}
          style={styles.note}
          textAlignVertical="top"
          value={note}
        />
        {promptVisible ? (
          <View style={styles.prompt}>
            <View style={styles.promptContent}>
              <Text style={styles.promptTitle}>{UI_TEXT.mood.promptTitle}</Text>
              <Text style={styles.promptText}>{prompt.text}</Text>
            </View>
            <Pressable
              accessibilityLabel={UI_TEXT.mood.dismissPrompt}
              accessibilityRole="button"
              onPress={() => setPromptVisible(false)}
              style={styles.closeButton}
            >
              <Text style={styles.closeText}>{UI_TEXT.common.closeSymbol}</Text>
            </Pressable>
          </View>
        ) : null}
        <View style={styles.saveButton}>
          <Button accessibilityLabel={UI_TEXT.mood.saveMood} disabled={selectedScore === null} onPress={saveMood}>
            {UI_TEXT.mood.saveMood}
          </Button>
        </View>
      </Card>

      <View style={styles.panel}>
        <Text style={styles.sectionTitle}>{UI_TEXT.mood.chartTitle}</Text>
        <View style={styles.rangeRow}>
          {UI_TEXT.mood.ranges.map((range, index) => (
            <Pressable
              key={range}
              accessibilityLabel={range}
              accessibilityRole="button"
              onPress={() => setRangeIndex(index)}
              style={[styles.rangeButton, rangeIndex === index ? styles.rangeButtonActive : null]}
            >
              <Text style={[styles.rangeText, rangeIndex === index ? styles.rangeTextActive : null]}>{range}</Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.chart}>
          {chartEntries.length === 0 ? (
            <Text style={styles.empty}>{UI_TEXT.common.empty}</Text>
          ) : (
            chartEntries.map((entry) => (
              <View key={entry.id} style={styles.barSlot}>
                <View style={[styles.bar, { height: BAR_HEIGHTS[entry.score] }]} />
              </View>
            ))
          )}
        </View>
      </View>

      <View style={styles.history}>
        <Text style={styles.sectionTitle}>{UI_TEXT.mood.entriesTitle}</Text>
        {entries.length === 0 ? <Text style={styles.empty}>{UI_TEXT.common.empty}</Text> : null}
        {entries.map((entry) => (
          <MoodEntryRow key={entry.id} entry={entry} />
        ))}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: Colors.teal,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    width: "100%",
  },
  barSlot: {
    alignItems: "center",
    flex: 1,
    justifyContent: "flex-end",
  },
  chart: {
    alignItems: "flex-end",
    backgroundColor: Colors.mist,
    borderRadius: 8,
    flexDirection: "row",
    gap: 8,
    height: 170,
    marginTop: 16,
    padding: 16,
  },
  closeButton: {
    alignItems: "center",
    backgroundColor: Colors.white,
    borderRadius: 8,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  closeText: {
    color: Colors.ink,
    fontSize: 18,
    fontWeight: "900",
  },
  empty: {
    color: Colors.grayMed,
    fontSize: 15,
  },
  history: {
    marginTop: 28,
  },
  note: {
    backgroundColor: Colors.grayLight,
    borderRadius: 8,
    color: Colors.grayDark,
    marginTop: 18,
    minHeight: 112,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  panel: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    marginTop: 26,
    padding: 22,
    shadowColor: Colors.navy,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.12,
    shadowRadius: 30,
  },
  prompt: {
    alignItems: "flex-start",
    backgroundColor: Colors.warmLight,
    borderRadius: 8,
    flexDirection: "row",
    gap: 14,
    marginTop: 18,
    padding: 18,
  },
  promptContent: {
    flex: 1,
  },
  promptText: {
    color: Colors.grayMed,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  promptTitle: {
    color: Colors.ink,
    fontSize: 16,
    fontWeight: "900",
  },
  rangeButton: {
    alignItems: "center",
    backgroundColor: Colors.grayLight,
    borderRadius: 8,
    flex: 1,
    justifyContent: "center",
    minHeight: 44,
  },
  rangeButtonActive: {
    backgroundColor: Colors.teal,
  },
  rangeRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },
  rangeText: {
    color: Colors.ink,
    fontWeight: "800",
  },
  rangeTextActive: {
    color: Colors.white,
  },
  saveButton: {
    marginTop: 18,
  },
  sectionTitle: {
    color: Colors.ink,
    fontSize: 22,
    fontWeight: "900",
  },
});
