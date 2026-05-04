import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/colors";
import { UI_TEXT } from "@/constants/content";
import type { MoodScore } from "@/types";

interface EmojiScaleProps {
  selectedScore: MoodScore | null;
  onSelect: (score: MoodScore) => void;
}

const SCORES: MoodScore[] = [1, 2, 3, 4, 5];

/** Renders the five-point Bloom mood scale. */
export function EmojiScale({ selectedScore, onSelect }: EmojiScaleProps): JSX.Element {
  return (
    <View style={styles.row}>
      {SCORES.map((score, index) => {
        const selected = selectedScore === score;

        return (
          <Pressable
            key={score}
            accessibilityLabel={`${UI_TEXT.mood.scaleLabels[index]} ${UI_TEXT.mood.moodOptionSuffix}`}
            accessibilityRole="button"
            onPress={() => onSelect(score)}
            style={[styles.option, selected ? styles.selectedOption : styles.unselectedOption]}
          >
            <Text style={styles.emoji}>{UI_TEXT.mood.scaleEmojis[index]}</Text>
            <Text style={styles.label}>
              {UI_TEXT.mood.scaleLabels[index]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  emoji: {
    fontSize: 30,
  },
  label: {
    color: Colors.grayMed,
    fontSize: 12,
    fontWeight: "700",
    marginTop: 8,
    textAlign: "center",
  },
  option: {
    alignItems: "center",
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    justifyContent: "center",
    minHeight: 80,
    paddingHorizontal: 8,
    paddingVertical: 12,
    shadowColor: Colors.navy,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
  },
  row: {
    flexDirection: "row",
    gap: 8,
    justifyContent: "space-between",
  },
  selectedOption: {
    backgroundColor: Colors.tealLight,
    borderColor: Colors.teal,
  },
  unselectedOption: {
    backgroundColor: Colors.white,
    borderColor: Colors.white,
  },
});
