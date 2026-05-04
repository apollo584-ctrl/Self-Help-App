import { Wind } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/colors";
import { UI_TEXT } from "@/constants/content";
import type { BreathingExercise } from "@/types";

interface BreathingExerciseCardProps {
  exercise: BreathingExercise;
  onPress: () => void;
}

/** Renders a breathing exercise card for the exercise grid. */
export function BreathingExerciseCard({ exercise, onPress }: BreathingExerciseCardProps): JSX.Element {
  const duration = exercise.phases.reduce((total, phase) => total + phase.durationSeconds, 0) * exercise.totalCycles;

  return (
    <Pressable
      accessibilityLabel={exercise.name}
      accessibilityRole="button"
      onPress={onPress}
      style={styles.card}
    >
      <View style={styles.icon}>
        <Wind color={Colors.teal} size={24} />
      </View>
      <Text style={styles.title}>{exercise.name}</Text>
      <Text style={styles.description}>{exercise.description}</Text>
      <Text style={styles.meta}>
        {UI_TEXT.breathe.bestForLabel}: {exercise.bestFor}
      </Text>
      <Text style={styles.subMeta}>
        {UI_TEXT.breathe.durationLabel}: {Math.ceil(duration / 60)} min
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    marginBottom: 16,
    padding: 22,
    shadowColor: Colors.navy,
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.1,
    shadowRadius: 26,
  },
  description: {
    color: Colors.grayMed,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  icon: {
    alignItems: "center",
    backgroundColor: Colors.tealLight,
    borderRadius: 8,
    height: 48,
    justifyContent: "center",
    marginBottom: 16,
    width: 48,
  },
  meta: {
    color: Colors.ink,
    fontSize: 14,
    fontWeight: "800",
    marginTop: 18,
  },
  subMeta: {
    color: Colors.grayMed,
    fontSize: 14,
    marginTop: 4,
  },
  title: {
    color: Colors.ink,
    fontSize: 22,
    fontWeight: "900",
  },
});
