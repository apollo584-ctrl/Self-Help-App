import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text } from "react-native";

import { Colors } from "@/constants/colors";

interface ButtonProps {
  children: ReactNode;
  onPress: () => void;
  accessibilityLabel: string;
  variant?: "primary" | "secondary" | "quiet";
  disabled?: boolean;
}

const VARIANT_STYLES = {
  primary: { backgroundColor: Colors.teal },
  secondary: { backgroundColor: Colors.navy },
  quiet: { backgroundColor: Colors.grayLight },
};

/** Renders a Bloom action button with accessible touch sizing. */
export function Button({
  children,
  onPress,
  accessibilityLabel,
  variant = "primary",
  disabled = false,
}: ButtonProps): JSX.Element {
  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={[styles.button, VARIANT_STYLES[variant], disabled ? styles.disabled : null]}
    >
      <Text style={[styles.text, variant === "quiet" ? styles.quietText : styles.lightText]}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    borderRadius: 8,
    justifyContent: "center",
    minHeight: 44,
    paddingHorizontal: 20,
    paddingVertical: 12,
    shadowColor: Colors.navy,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
  },
  disabled: {
    opacity: 0.5,
  },
  lightText: {
    color: Colors.white,
  },
  quietText: {
    color: Colors.grayDark,
  },
  text: {
    fontSize: 16,
    fontWeight: "700",
  },
});
