import { StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/colors";

interface ProgressRingProps {
  progress: number;
  label: string;
}

/** Renders a lightweight progress indicator that can be replaced with SVG later. */
export function ProgressRing({ progress, label }: ProgressRingProps): JSX.Element {
  const normalizedProgress = Math.max(0, Math.min(progress, 1));
  const percent = Math.round(normalizedProgress * 100);

  return (
    <View
      accessibilityLabel={label}
      accessibilityRole="progressbar"
      style={styles.ring}
    >
      <Text style={styles.text}>{percent}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ring: {
    alignItems: "center",
    backgroundColor: Colors.white,
    borderColor: Colors.teal,
    borderRadius: 48,
    borderWidth: 8,
    height: 96,
    justifyContent: "center",
    width: 96,
  },
  text: {
    color: Colors.ink,
    fontSize: 18,
    fontWeight: "900",
  },
});
