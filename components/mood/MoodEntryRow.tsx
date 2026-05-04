import { StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/colors";

import type { MoodEntry } from "@/types";
import { formatEntryTimestamp } from "@/utils/date";

interface MoodEntryRowProps {
  entry: MoodEntry;
}

/** Renders one past mood entry in the mood history list. */
export function MoodEntryRow({ entry }: MoodEntryRowProps): JSX.Element {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.emoji}>{entry.emoji}</Text>
        <View style={styles.content}>
          <Text style={styles.date}>{formatEntryTimestamp(entry.timestamp)}</Text>
          {entry.note ? <Text style={styles.note} numberOfLines={2}>{entry.note}</Text> : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    marginBottom: 12,
    padding: 16,
  },
  content: {
    flex: 1,
  },
  date: {
    color: Colors.ink,
    fontWeight: "800",
  },
  emoji: {
    fontSize: 32,
  },
  note: {
    color: Colors.grayMed,
    marginTop: 4,
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
    gap: 12,
  },
});
