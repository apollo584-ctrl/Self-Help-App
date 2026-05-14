import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { ROUTINE_DEFAULTS } from "@/constants/content";
import type { RoutineCompletion, RoutineStep, RoutineType } from "@/types";
import { toISODate } from "@/utils/date";
import { createId } from "@/utils/id";
import { getRoutineStepsForDate } from "@/utils/routineProgress";

interface RoutineStore {
  morningSteps: RoutineStep[];
  eveningSteps: RoutineStep[];
  morningProgressDate: string | null;
  eveningProgressDate: string | null;
  completions: RoutineCompletion[];
  toggleStep: (type: RoutineType, stepId: string) => void;
  addStep: (type: RoutineType, step: RoutineStep) => void;
  removeStep: (type: RoutineType, stepId: string) => void;
  completeRoutine: (type: RoutineType) => void;
  resetDailySteps: (type: RoutineType) => void;
}

function cloneSteps(steps: RoutineStep[]): RoutineStep[] {
  return steps.map((step) => ({ ...step }));
}

function getStepKey(type: RoutineType): "morningSteps" | "eveningSteps" {
  return type === "morning" ? "morningSteps" : "eveningSteps";
}

function getProgressDateKey(type: RoutineType): "morningProgressDate" | "eveningProgressDate" {
  return type === "morning" ? "morningProgressDate" : "eveningProgressDate";
}

export const useRoutineStore = create<RoutineStore>()(
  persist(
    (set) => ({
      morningSteps: cloneSteps(ROUTINE_DEFAULTS.morning),
      eveningSteps: cloneSteps(ROUTINE_DEFAULTS.evening),
      morningProgressDate: null,
      eveningProgressDate: null,
      completions: [],
      toggleStep: (type: RoutineType, stepId: string): void => {
        const stepKey = getStepKey(type);
        const progressDateKey = getProgressDateKey(type);
        const today = toISODate();

        set((state) => {
          const steps = getRoutineStepsForDate(state[stepKey], state[progressDateKey], today);

          return {
            [stepKey]: steps.map((step) => (step.id === stepId ? { ...step, completed: !step.completed } : step)),
            [progressDateKey]: today,
          };
        });
      },
      addStep: (type: RoutineType, step: RoutineStep): void => {
        const stepKey = getStepKey(type);
        const progressDateKey = getProgressDateKey(type);
        const today = toISODate();

        set((state) => {
          const steps = getRoutineStepsForDate(state[stepKey], state[progressDateKey], today);

          return { [stepKey]: [...steps, step], [progressDateKey]: today };
        });
      },
      removeStep: (type: RoutineType, stepId: string): void => {
        const stepKey = getStepKey(type);
        const progressDateKey = getProgressDateKey(type);
        const today = toISODate();

        set((state) => {
          const steps = getRoutineStepsForDate(state[stepKey], state[progressDateKey], today);

          return { [stepKey]: steps.filter((step) => step.id !== stepId), [progressDateKey]: today };
        });
      },
      completeRoutine: (type: RoutineType): void => {
        const completedDate = toISODate();
        const stepKey = getStepKey(type);
        const progressDateKey = getProgressDateKey(type);

        set((state) => {
          const steps = getRoutineStepsForDate(state[stepKey], state[progressDateKey], completedDate);
          const alreadyCompleted = state.completions.some(
            (completion) => completion.routineType === type && completion.completedDate === completedDate,
          );

          return {
            [stepKey]: steps.map((step) => ({ ...step, completed: true })),
            [progressDateKey]: completedDate,
            completions: alreadyCompleted
              ? state.completions
              : [
                  {
                    id: createId("routine"),
                    routineType: type,
                    completedDate,
                    timestamp: Date.now(),
                  },
                  ...state.completions,
                ],
          };
        });
      },
      resetDailySteps: (type: RoutineType): void => {
        const stepKey = getStepKey(type);
        const progressDateKey = getProgressDateKey(type);
        const today = toISODate();

        set((state) => ({
          [stepKey]: state[stepKey].map((step) => ({ ...step, completed: false })),
          [progressDateKey]: today,
        }));
      },
    }),
    {
      name: "bloom-routine-store",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
