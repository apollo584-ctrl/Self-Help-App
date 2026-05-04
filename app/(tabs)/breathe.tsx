import { router } from "expo-router";
import { StyleSheet, Text } from "react-native";

import { BreathingExerciseCard } from "@/components/breathing/BreathingExerciseCard";
import { Page, PageHeader } from "@/components/ui/Page";
import { Colors } from "@/constants/colors";
import { BREATHING_EXERCISES, UI_TEXT } from "@/constants/content";

/** Renders breathing exercise selection. */
export default function BreatheScreen(): JSX.Element {
  return (
    <Page>
      <PageHeader eyebrow={UI_TEXT.tabs.breathe} title={UI_TEXT.breathe.title} body={UI_TEXT.home.heroBody} />
      <Text style={styles.today}>{UI_TEXT.common.today}</Text>
      <>{BREATHING_EXERCISES.map((exercise) => (
          <BreathingExerciseCard
            key={exercise.id}
            exercise={exercise}
            onPress={() => router.push({ pathname: "/breathing/[exerciseId]", params: { exerciseId: exercise.id } })}
          />
        ))}</>
    </Page>
  );
}

const styles = StyleSheet.create({
  today: {
    color: Colors.teal,
    fontSize: 13,
    fontWeight: "900",
    marginBottom: 16,
    textTransform: "uppercase",
  },
});
