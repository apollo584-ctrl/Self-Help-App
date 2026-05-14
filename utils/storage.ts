import * as FileSystem from "expo-file-system";
import { Platform } from "react-native";

import type { GratitudeEntry, MoodEntry, RoutineCompletion, UserProfile } from "@/types";

export interface ExportPayload {
  exportedAt: string;
  profile: UserProfile;
  moodEntries: MoodEntry[];
  gratitudeEntries: GratitudeEntry[];
  routineCompletions: RoutineCompletion[];
}

export interface LocalExportResult {
  fileName: string;
  json: string;
  uri: string | null;
}

/** Builds an offline JSON export payload from local store data. */
export function createLocalExport(payload: ExportPayload): string {
  return JSON.stringify(payload, null, 2);
}

/** Creates a stable export filename from an ISO timestamp. */
export function createExportFileName(exportedAt: string): string {
  const safeTimestamp = exportedAt.replace(/[:.]/g, "-");
  return `bloom-export-${safeTimestamp}.json`;
}

/** Writes the local export to a JSON file without sending data off-device. */
export async function writeLocalExport(payload: ExportPayload): Promise<LocalExportResult> {
  const json = createLocalExport(payload);
  const fileName = createExportFileName(payload.exportedAt);

  if (Platform.OS === "web") {
    downloadWebJsonFile(fileName, json);
    return { fileName, json, uri: null };
  }

  if (FileSystem.documentDirectory === null) {
    throw new Error("Document storage is unavailable.");
  }

  const uri = `${FileSystem.documentDirectory}${fileName}`;
  await FileSystem.writeAsStringAsync(uri, json, { encoding: FileSystem.EncodingType.UTF8 });

  return { fileName, json, uri };
}

function downloadWebJsonFile(fileName: string, json: string): void {
  if (typeof document === "undefined" || typeof URL === "undefined" || typeof Blob === "undefined") {
    throw new Error("Browser download APIs are unavailable.");
  }

  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  try {
    link.href = url;
    link.download = fileName;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } finally {
    URL.revokeObjectURL(url);
  }
}
