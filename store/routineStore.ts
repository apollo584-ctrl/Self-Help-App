import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { ROUTINE_DEFAULTS } from "@/constants/content";
import type { RoutineCompletion, RoutineStep, RoutineType } from "@/types";
import { toISODate } from "@/utils/date";
import { createId } from "@/utils/id";

interface RoutineStore {
  morningSteps: RoutineStep[];
  eveningSteps: RoutineStep[];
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

export const useRoutineStore = create<RoutineStore>()(
  persist(
    (set) => ({
      morningSteps: cloneSteps(ROUTINE_DEFAULTS.morning),
      eveningSteps: cloneSteps(ROUTINE_DEFAULTS.evening),
      completions: [],
      toggleStep: (type: RoutineType, stepId: string): void => {
        const stepKey = getStepKey(type);
        set((state) => ({
          [stepKey]: state[stepKey].map((step) =>
            step.id === stepId ? { ...step, completed: !step.completed } : step,
          ),
        }));
      },
      addStep: (type: RoutineType, step: RoutineStep): void => {
        const stepKey = getStepKey(type);
        set((state) => ({ [stepKey]: [...state[stepKey], step] }));
      },
      removeStep: (type: RoutineType, stepId: string): void => {
        const stepKey = getStepKey(type);
        set((state) => ({ [stepKey]: state[stepKey].filter((step) => step.id !== stepId) }));
      },
      completeRoutine: (type: RoutineType): void => {
        const completedDate = toISODate();
        const stepKey = getStepKey(type);

        set((state) => {
          const alreadyCompleted = state.completions.some(
            (completion) => completion.routineType === type && completion.completedDate === completedDate,
          );

          return {
            [stepKey]: state[stepKey].map((step) => ({ ...step, completed: true })),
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
        set((state) => ({ [stepKey]: state[stepKey].map((step) => ({ ...step, completed: false })) }));
      },
    }),
    {
      name: "bloom-routine-store",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
