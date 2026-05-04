import { useEffect, useState } from "react";
import { AccessibilityInfo } from "react-native";

/** Tracks the platform reduced-motion preference for animation-heavy screens. */
export function useReducedMotion(): boolean {
  const [reducedMotionEnabled, setReducedMotionEnabled] = useState<boolean>(false);

  useEffect(() => {
    let mounted = true;

    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (mounted) {
          setReducedMotionEnabled(enabled);
        }
      })
      .catch(() => {
        if (mounted) {
          setReducedMotionEnabled(false);
        }
      });

    const subscription = AccessibilityInfo.addEventListener("reduceMotionChanged", setReducedMotionEnabled);

    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  return reducedMotionEnabled;
}
