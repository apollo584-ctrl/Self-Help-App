import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { GratitudeEntry } from "@/types";

interface GratitudeStore {
  entries: GratitudeEntry[];
  addEntry: (entry: GratitudeEntry) => void;
  deleteEntry: (id: string) => void;
  searchEntries: (query: string) => GratitudeEntry[];
}

export const useGratitudeStore = create<GratitudeStore>()(
  persist(
    (set, get) => ({
      entries: [],
      addEntry: (entry: GratitudeEntry): void => {
        set((state) => ({ entries: [entry, ...state.entries] }));
      },
      deleteEntry: (id: string): void => {
        set((state) => ({ entries: state.entries.filter((entry) => entry.id !== id) }));
      },
      searchEntries: (query: string): GratitudeEntry[] => {
        const normalizedQuery = query.trim().toLowerCase();
        if (normalizedQuery.length === 0) {
          return get().entries;
        }

        return get().entries.filter((entry) => {
          const haystack = [...entry.items, entry.note ?? ""].join(" ").toLowerCase();
          return haystack.includes(normalizedQuery);
        });
      },
    }),
    {
      name: "bloom-gratitude-store",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
