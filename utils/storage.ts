import type { GratitudeEntry, MoodEntry, RoutineCompletion, UserProfile } from "@/types";

export interface ExportPayload {
  exportedAt: string;
  profile: UserProfile;
  moodEntries: MoodEntry[];
  gratitudeEntries: GratitudeEntry[];
  routineCompletions: RoutineCompletion[];
}

/** Builds an offline JSON export payload from local store data. */
export function createLocalExport(payload: ExportPayload): string {
  return JSON.stringify(payload, null, 2);
}
