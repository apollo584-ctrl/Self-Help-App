import type { RoutineStep } from "@/types";

/** Returns a local date string in YYYY-MM-DD format for routine progress checks. */
export function getLocalDateKey(timestamp: number = Date.now()): string {
  return new Date(timestamp).toLocaleDateString("en-CA");
}

/** Returns steps for the requested day, clearing stale completion flags from older days. */
export function getRoutineStepsForDate(
  steps: RoutineStep[],
  progressDate: string | null,
  dateKey: string = getLocalDateKey(),
): RoutineStep[] {
  if (progressDate === dateKey) {
    return steps;
  }

  return steps.map((step) => ({ ...step, completed: false }));
}

/** Returns whether this routine is complete for the requested day. */
export function isRoutineCompleteForDate(
  steps: RoutineStep[],
  progressDate: string | null,
  dateKey: string = getLocalDateKey(),
): boolean {
  return progressDate === dateKey && steps.length > 0 && steps.every((step) => step.completed);
}
