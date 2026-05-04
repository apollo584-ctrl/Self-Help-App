import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { MoodEntry } from "@/types";

interface MoodStore {
  entries: MoodEntry[];
  addEntry: (entry: MoodEntry) => void;
  deleteEntry: (id: string) => void;
  getEntriesForRange: (startMs: number, endMs: number) => MoodEntry[];
}

export const useMoodStore = create<MoodStore>()(
  persist(
    (set, get) => ({
      entries: [],
      addEntry: (entry: MoodEntry): void => {
        set((state) => ({ entries: [entry, ...state.entries] }));
      },
      deleteEntry: (id: string): void => {
        set((state) => ({ entries: state.entries.filter((entry) => entry.id !== id) }));
      },
      getEntriesForRange: (startMs: number, endMs: number): MoodEntry[] => {
        return get().entries.filter((entry) => entry.timestamp >= startMs && entry.timestamp <= endMs);
      },
    }),
    {
      name: "bloom-mood-store",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
