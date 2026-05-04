import { Redirect } from "expo-router";

import { useUserStore } from "@/store/userStore";

/** Routes users to onboarding until the local profile is complete. */
export default function IndexRoute(): JSX.Element {
  const onboardingComplete = useUserStore((state) => state.profile.onboardingComplete);

  return <Redirect href={onboardingComplete ? "/(tabs)" : "/onboarding/welcome"} />;
}
