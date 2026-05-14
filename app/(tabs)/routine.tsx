import { Plus } from "lucide-react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { RoutineStepRow } from "@/components/routine/RoutineStepRow";
import { Button } from "@/components/ui/Button";
import { Page, PageHeader } from "@/components/ui/Page";
import { Colors } from "@/constants/colors";
import { UI_TEXT } from "@/constants/content";
import { useRoutineStore } from "@/store/routineStore";
import type { RoutineStep, RoutineType } from "@/types";
import { createId } from "@/utils/id";
import { getLocalDateKey, getRoutineStepsForDate } from "@/utils/routineProgress";
import { calculateStreak } from "@/utils/streak";

interface RoutineSectionProps {
  title: string;
  type: RoutineType;
  steps: RoutineStep[];
  editMode: boolean;
  completions: ReturnType<typeof useRoutineStore.getState>["completions"];
  onAddStep: (type: RoutineType) => void;
  onComplete: (type: RoutineType) => void;
  onRemove: (type: RoutineType, stepId: string) => void;
  onToggle: (type: RoutineType, stepId: string) => void;
}

/** Renders routine management and completion. */
export default function RoutineScreen(): JSX.Element {
  const [editMode, setEditMode] = useState<boolean>(false);
  const morningSteps = useRoutineStore((state) => state.morningSteps);
  const eveningSteps = useRoutineStore((state) => state.eveningSteps);
  const morningProgressDate = useRoutineStore((state) => state.morningProgressDate);
  const eveningProgressDate = useRoutineStore((state) => state.eveningProgressDate);
  const completions = useRoutineStore((state) => state.completions);
  const toggleStep = useRoutineStore((state) => state.toggleStep);
  const removeStep = useRoutineStore((state) => state.removeStep);
  const addStep = useRoutineStore((state) => state.addStep);
  const completeRoutine = useRoutineStore((state) => state.completeRoutine);
  const today = getLocalDateKey();
  const dailyMorningSteps = getRoutineStepsForDate(morningSteps, morningProgressDate, today);
  const dailyEveningSteps = getRoutineStepsForDate(eveningSteps, eveningProgressDate, today);

  function createCustomStep(type: RoutineType): void {
    addStep(type, {
      id: createId("step"),
      label: type === "morning" ? UI_TEXT.routine.addMorningStep : UI_TEXT.routine.addEveningStep,
      duration: null,
      type: "custom",
      completed: false,
    });
  }

  return (
    <Page>
      <PageHeader eyebrow={UI_TEXT.tabs.routine} title={UI_TEXT.routine.title} body={UI_TEXT.routine.brokenStreak} />
      <View style={styles.toolbar}>
        <Text style={styles.today}>{UI_TEXT.common.today}</Text>
        <Pressable
          accessibilityLabel={UI_TEXT.routine.editMode}
          accessibilityRole="switch"
          accessibilityState={{ checked: editMode }}
          onPress={() => setEditMode((value) => !value)}
          style={[styles.editButton, editMode ? styles.editButtonActive : null]}
        >
          <Text style={[styles.editText, editMode ? styles.editTextActive : null]}>{UI_TEXT.routine.editMode}</Text>
        </Pressable>
      </View>
      <RoutineSection
        completions={completions}
        editMode={editMode}
        onAddStep={createCustomStep}
        onComplete={completeRoutine}
        onRemove={removeStep}
        onToggle={toggleStep}
        steps={dailyMorningSteps}
        title={UI_TEXT.routine.morningTitle}
        type="morning"
      />
      <RoutineSection
        completions={completions}
        editMode={editMode}
        onAddStep={createCustomStep}
        onComplete={completeRoutine}
        onRemove={removeStep}
        onToggle={toggleStep}
        steps={dailyEveningSteps}
        title={UI_TEXT.routine.eveningTitle}
        type="evening"
      />
    </Page>
  );
}

function RoutineSection({
  title,
  type,
  steps,
  editMode,
  completions,
  onAddStep,
  onComplete,
  onRemove,
  onToggle,
}: RoutineSectionProps): JSX.Element {
  const routineCompletions = completions.filter((completion) => completion.routineType === type);
  const streak = calculateStreak(routineCompletions);

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>{title}</Text>
          <Text style={styles.streak}>
            {streak} {UI_TEXT.routine.streakDisplay}
          </Text>
        </View>
        {editMode ? (
          <Pressable
            accessibilityLabel={UI_TEXT.routine.addStep}
            accessibilityRole="button"
            onPress={() => onAddStep(type)}
            style={styles.addButton}
          >
            <Plus color={Colors.teal} size={22} />
          </Pressable>
        ) : null}
      </View>
      {steps.map((step) => (
        <RoutineStepRow
          key={step.id}
          editMode={editMode}
          onRemove={() => onRemove(type, step.id)}
          onToggle={() => onToggle(type, step.id)}
          step={step}
        />
      ))}
      <Button accessibilityLabel={UI_TEXT.routine.completeRoutine} onPress={() => onComplete(type)}>
        {UI_TEXT.routine.completeRoutine}
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  addButton: {
    alignItems: "center",
    backgroundColor: Colors.tealLight,
    borderRadius: 8,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  editButton: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    minHeight: 44,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  editButtonActive: {
    backgroundColor: Colors.teal,
  },
  editText: {
    color: Colors.ink,
    fontWeight: "800",
  },
  editTextActive: {
    color: Colors.white,
  },
  section: {
    marginBottom: 30,
  },
  sectionHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  sectionTitle: {
    color: Colors.ink,
    fontSize: 26,
    fontWeight: "900",
  },
  streak: {
    color: Colors.grayMed,
    marginTop: 4,
  },
  today: {
    color: Colors.teal,
    fontSize: 13,
    fontWeight: "900",
    textTransform: "uppercase",
  },
  toolbar: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },
});
