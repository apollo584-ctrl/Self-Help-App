import { Check, GripVertical, Trash2 } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/colors";
import type { RoutineStep } from "@/types";
import { formatDuration } from "@/utils/date";

interface RoutineStepRowProps {
  step: RoutineStep;
  editMode: boolean;
  onToggle: () => void;
  onRemove: () => void;
}

/** Renders a single routine step with completion and edit affordances. */
export function RoutineStepRow({ step, editMode, onToggle, onRemove }: RoutineStepRowProps): JSX.Element {
  return (
    <View style={styles.card}>
      {editMode ? <GripVertical color={Colors.grayMed} size={20} /> : null}
      <Pressable
        accessibilityLabel={step.label}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: step.completed }}
        onPress={onToggle}
        style={[styles.checkbox, step.completed ? styles.checkedBox : styles.uncheckedBox]}
      >
        {step.completed ? <Check color={Colors.white} size={20} /> : null}
      </Pressable>
      <View style={styles.content}>
        <Text style={styles.label}>{step.label}</Text>
        <Text style={styles.duration}>{formatDuration(step.duration)}</Text>
      </View>
      {editMode ? (
        <Pressable
          accessibilityLabel={step.label}
          accessibilityRole="button"
          onPress={onRemove}
          style={styles.removeButton}
        >
          <Trash2 color={Colors.grayDark} size={20} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    backgroundColor: Colors.white,
    borderRadius: 8,
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
    padding: 16,
  },
  checkbox: {
    alignItems: "center",
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: "center",
    minHeight: 44,
    minWidth: 44,
  },
  checkedBox: {
    backgroundColor: Colors.teal,
    borderColor: Colors.teal,
  },
  content: {
    flex: 1,
  },
  duration: {
    color: Colors.grayMed,
    fontSize: 14,
    marginTop: 4,
  },
  label: {
    color: Colors.ink,
    fontWeight: "800",
  },
  removeButton: {
    alignItems: "center",
    backgroundColor: Colors.warmLight,
    borderRadius: 8,
    justifyContent: "center",
    minHeight: 44,
    minWidth: 44,
  },
  uncheckedBox: {
    backgroundColor: Colors.white,
    borderColor: Colors.grayMed,
  },
});
