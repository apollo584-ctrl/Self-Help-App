import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import { Colors } from "@/constants/colors";

interface CardProps {
  children: ReactNode;
  tone?: "plain" | "teal" | "warm" | "purple" | "navy";
}

const TONE_STYLES = {
  plain: { backgroundColor: Colors.white },
  teal: { backgroundColor: Colors.tealLight },
  warm: { backgroundColor: Colors.warmLight },
  purple: { backgroundColor: Colors.purpleLight },
  navy: { backgroundColor: Colors.navyLight },
};

/** Renders a reusable card surface for repeated content blocks. */
export function Card({ children, tone = "plain" }: CardProps): JSX.Element {
  return <View style={[styles.card, TONE_STYLES[tone]]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    borderColor: Colors.white,
    borderRadius: 8,
    borderWidth: 1,
    padding: 20,
    shadowColor: Colors.navy,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.14,
    shadowRadius: 30,
  },
});
