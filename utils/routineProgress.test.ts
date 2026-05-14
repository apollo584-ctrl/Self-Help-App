import type { RoutineStep } from "@/types";

import { getRoutineStepsForDate, isRoutineCompleteForDate } from "./routineProgress";

const completedSteps: RoutineStep[] = [
  { id: "one", label: "One", duration: null, type: "custom", completed: true },
  { id: "two", label: "Two", duration: 60, type: "breathing", completed: true },
];

describe("routine progress", () => {
  it("keeps completed steps when progress belongs to the same date", () => {
    const steps = getRoutineStepsForDate(completedSteps, "2026-05-14", "2026-05-14");

    expect(steps.every((step) => step.completed)).toBe(true);
  });

  it("clears completed steps when progress is stale", () => {
    const steps = getRoutineStepsForDate(completedSteps, "2026-05-13", "2026-05-14");

    expect(steps.every((step) => !step.completed)).toBe(true);
  });

  it("does not count a stale completed routine as complete today", () => {
    expect(isRoutineCompleteForDate(completedSteps, "2026-05-13", "2026-05-14")).toBe(false);
  });

  it("counts a same-day fully checked routine as complete", () => {
    expect(isRoutineCompleteForDate(completedSteps, "2026-05-14", "2026-05-14")).toBe(true);
  });
});
