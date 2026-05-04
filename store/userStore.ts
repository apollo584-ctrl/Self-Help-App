import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { UserProfile } from "@/types";

interface UserStore {
  profile: UserProfile;
  updateProfile: (profile: Partial<UserProfile>) => void;
  completeOnboarding: () => void;
}

const DEFAULT_PROFILE: UserProfile = {
  name: "Friend",
  createdAt: Date.now(),
  onboardingComplete: false,
  preferredMorningTime: "08:00",
  preferredEveningTime: "20:30",
  isPremium: false,
};

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      profile: DEFAULT_PROFILE,
      updateProfile: (profile: Partial<UserProfile>): void => {
        set((state) => ({ profile: { ...state.profile, ...profile } }));
      },
      completeOnboarding: (): void => {
        set((state) => ({ profile: { ...state.profile, onboardingComplete: true } }));
      },
    }),
    {
      name: "bloom-user-store",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
