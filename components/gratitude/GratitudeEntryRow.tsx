import { StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/colors";

import type { GratitudeEntry } from "@/types";
import { formatEntryTimestamp } from "@/utils/date";

interface GratitudeEntryRowProps {
  entry: GratitudeEntry;
}

/** Renders one gratitude entry in the library list. */
export function GratitudeEntryRow({ entry }: GratitudeEntryRowProps): JSX.Element {
  return (
    <View style={styles.card}>
      <Text style={styles.date}>{formatEntryTimestamp(entry.timestamp)}</Text>
      <Text style={styles.items}>{entry.items.join(", ")}</Text>
      {entry.note ? <Text style={styles.note}>{entry.note}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    marginBottom: 12,
    padding: 18,
  },
  date: {
    color: Colors.ink,
    fontWeight: "800",
  },
  items: {
    color: Colors.grayMed,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  note: {
    color: Colors.grayMed,
    marginTop: 8,
  },
});
