import type { RoutineType } from "@/types";
import { UI_TEXT } from "@/constants/content";

/** Returns a local ISO date string in YYYY-MM-DD format. */
export function toISODate(timestamp: number = Date.now()): string {
  return new Date(timestamp).toLocaleDateString("en-CA");
}

/** Returns the active daily routine period based on local time. */
export function getRoutineTypeForNow(date: Date = new Date()): RoutineType {
  return date.getHours() < 17 ? "morning" : "evening";
}

/** Formats seconds into a compact duration label. */
export function formatDuration(seconds: number | null): string {
  if (seconds === null) {
    return UI_TEXT.common.noTimer;
  }

  if (seconds < 60) {
    return `${seconds}${UI_TEXT.common.secondsAbbr}`;
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return remainingSeconds === 0
    ? `${minutes} ${UI_TEXT.common.minuteAbbr}`
    : `${minutes}m ${remainingSeconds}${UI_TEXT.common.secondsAbbr}`;
}

/** Returns a short date and time label for entry lists. */
export function formatEntryTimestamp(timestamp: number): string {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(timestamp));
}
