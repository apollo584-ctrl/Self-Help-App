export interface MoodEntry {
  id: string;
  timestamp: number;
  score: 1 | 2 | 3 | 4 | 5;
  emoji: string;
  note: string | null;
  promptId: string | null;
}

export interface GratitudeEntry {
  id: string;
  timestamp: number;
  items: string[];
  note: string | null;
}

export interface RoutineStep {
  id: string;
  label: string;
  duration: number | null;
  type: "breathing" | "gratitude" | "journal" | "intention" | "custom";
  completed: boolean;
}

export interface Routine {
  id: string;
  type: "morning" | "evening";
  steps: RoutineStep[];
  streakCount: number;
  lastCompletedDate: string | null;
}

export interface UserProfile {
  name: string;
  createdAt: number;
  onboardingComplete: boolean;
  preferredMorningTime: string | null;
  preferredEveningTime: string | null;
  isPremium: boolean;
}

export interface JournalPrompt {
  id: string;
  text: string;
  theme: "emotional-awareness" | "gratitude" | "stress" | "growth" | "rest";
}

export interface BreathingExercise {
  id: string;
  name: string;
  description: string;
  bestFor: string;
  phases: BreathingPhase[];
  totalCycles: number;
}

export interface BreathingPhase {
  label: string;
  durationSeconds: number;
  cueText: string;
}

export interface ThoughtReframe {
  negative: string;
  neutral: string;
  positive: string;
}

export interface PushNotificationTemplate {
  title: string;
  body: string;
  type: "morning" | "evening" | "reengagement";
}

export interface RoutineCompletion {
  id: string;
  routineType: "morning" | "evening";
  completedDate: string;
  timestamp: number;
}

export type RoutineType = "morning" | "evening";
export type MoodScore = MoodEntry["score"];
