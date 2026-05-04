import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

import { Button } from "@/components/ui/Button";
import { Colors } from "@/constants/colors";
import { BREATHING_EXERCISES, UI_TEXT } from "@/constants/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Renders the animated breathing exercise detail screen. */
export default function BreathingExerciseScreen(): JSX.Element {
  const params = useLocalSearchParams<{ exerciseId: string }>();
  const exercise = useMemo(
    () => BREATHING_EXERCISES.find((item) => item.id === params.exerciseId) ?? BREATHING_EXERCISES[0],
    [params.exerciseId],
  );
  const [running, setRunning] = useState<boolean>(false);
  const [phaseIndex, setPhaseIndex] = useState<number>(0);
  const [cycle, setCycle] = useState<number>(1);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(exercise.phases[0].durationSeconds);
  const reduceMotion = useReducedMotion();
  const scale = useSharedValue<number>(1);
  const phase = exercise.phases[phaseIndex];
  const complete = cycle > exercise.totalCycles;

  const animatedCircleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  useEffect(() => {
    setPhaseIndex(0);
    setCycle(1);
    setRunning(false);
    setSecondsRemaining(exercise.phases[0].durationSeconds);
    scale.value = 1;
  }, [exercise, scale]);

  useEffect(() => {
    if (!running || complete) {
      return;
    }

    if (!reduceMotion) {
      scale.value = withTiming(phase.label === "INHALE" ? 1.18 : 0.92, {
        duration: phase.durationSeconds * 1000,
      });
    }

    const intervalId = setInterval(() => {
      setSecondsRemaining((currentSeconds) => {
        if (currentSeconds > 1) {
          return currentSeconds - 1;
        }

        setPhaseIndex((currentPhaseIndex) => {
          const nextPhaseIndex = currentPhaseIndex + 1;
          if (nextPhaseIndex < exercise.phases.length) {
            setSecondsRemaining(exercise.phases[nextPhaseIndex].durationSeconds);
            return nextPhaseIndex;
          }

          setCycle((currentCycle) => currentCycle + 1);
          setSecondsRemaining(exercise.phases[0].durationSeconds);
          return 0;
        });

        return currentSeconds;
      });
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [complete, exercise.phases, phase, reduceMotion, running, scale]);

  function reset(): void {
    setRunning(false);
    setPhaseIndex(0);
    setCycle(1);
    setSecondsRemaining(exercise.phases[0].durationSeconds);
    scale.value = 1;
  }

  return (
    <View style={styles.screen}>
      <Pressable accessibilityLabel={UI_TEXT.breathe.close} accessibilityRole="button" onPress={() => router.back()} style={styles.back}>
        <Text style={styles.backText}>{UI_TEXT.breathe.close}</Text>
      </Pressable>

      <View style={styles.panel}>
        <Text style={styles.kicker}>{UI_TEXT.tabs.breathe}</Text>
        <Text style={styles.title}>{exercise.name}</Text>
        <Text style={styles.description}>{complete ? UI_TEXT.breathe.completeBody : exercise.description}</Text>

        <Animated.View style={[styles.circle, animatedCircleStyle]}>
          <Text style={styles.phase}>{complete ? UI_TEXT.breathe.completeTitle : phase.label}</Text>
          <Text style={styles.count}>{complete ? "" : secondsRemaining}</Text>
        </Animated.View>

        <Text style={styles.cue}>{complete ? UI_TEXT.breathe.completeTitle : phase.cueText}</Text>
        <Text style={styles.cycle}>
          {UI_TEXT.breathe.cycleLabel} {Math.min(cycle, exercise.totalCycles)} {UI_TEXT.breathe.cycleConnector}{" "}
          {exercise.totalCycles}
        </Text>
      </View>

      <View style={styles.actions}>
        <View style={styles.action}>
          <Button accessibilityLabel={running ? UI_TEXT.breathe.pause : UI_TEXT.breathe.start} onPress={() => setRunning((value) => !value)}>
            {running ? UI_TEXT.breathe.pause : UI_TEXT.breathe.start}
          </Button>
        </View>
        <View style={styles.action}>
          <Button accessibilityLabel={UI_TEXT.breathe.reset} onPress={reset} variant="quiet">
            {UI_TEXT.breathe.reset}
          </Button>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  action: {
    flex: 1,
  },
  actions: {
    alignSelf: "center",
    flexDirection: "row",
    gap: 14,
    maxWidth: 760,
    width: "100%",
  },
  back: {
    alignSelf: "flex-start",
    backgroundColor: Colors.white,
    borderRadius: 8,
    marginBottom: 24,
    minHeight: 44,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backText: {
    color: Colors.ink,
    fontWeight: "800",
  },
  circle: {
    alignItems: "center",
    alignSelf: "center",
    backgroundColor: Colors.teal,
    borderRadius: 140,
    height: 260,
    justifyContent: "center",
    marginTop: 34,
    width: 260,
  },
  count: {
    color: Colors.white,
    fontSize: 54,
    fontWeight: "900",
    marginTop: 10,
  },
  cue: {
    color: Colors.navyLight,
    fontSize: 18,
    lineHeight: 27,
    marginTop: 34,
    textAlign: "center",
  },
  cycle: {
    color: Colors.navyLight,
    marginTop: 10,
    textAlign: "center",
  },
  description: {
    color: Colors.navyLight,
    fontSize: 17,
    lineHeight: 27,
    marginTop: 16,
    textAlign: "center",
  },
  kicker: {
    color: Colors.warm,
    fontSize: 13,
    fontWeight: "900",
    textAlign: "center",
    textTransform: "uppercase",
  },
  panel: {
    alignSelf: "center",
    backgroundColor: Colors.ink,
    borderRadius: 8,
    flex: 1,
    justifyContent: "center",
    marginBottom: 22,
    maxWidth: 900,
    padding: 34,
    width: "100%",
  },
  phase: {
    color: Colors.white,
    fontSize: 24,
    fontWeight: "900",
  },
  screen: {
    backgroundColor: Colors.mist,
    flex: 1,
    padding: 24,
  },
  title: {
    color: Colors.white,
    fontSize: 44,
    fontWeight: "900",
    marginTop: 12,
    textAlign: "center",
  },
});
