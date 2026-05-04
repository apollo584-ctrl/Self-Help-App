import type { ReactNode } from "react";
import { Modal as NativeModal, Pressable, StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/colors";
import { UI_TEXT } from "@/constants/content";

interface ModalProps {
  title: string;
  visible: boolean;
  onClose: () => void;
  closeLabel: string;
  children: ReactNode;
}

/** Renders a simple accessible modal shell. */
export function Modal({ title, visible, onClose, closeLabel, children }: ModalProps): JSX.Element {
  return (
    <NativeModal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            <Pressable
              accessibilityLabel={closeLabel}
              accessibilityRole="button"
              onPress={onClose}
              style={styles.closeButton}
            >
              <Text style={styles.closeText}>{UI_TEXT.common.closeSymbol}</Text>
            </Pressable>
          </View>
          {children}
        </View>
      </View>
    </NativeModal>
  );
}

const styles = StyleSheet.create({
  closeButton: {
    alignItems: "center",
    backgroundColor: Colors.grayLight,
    borderRadius: 8,
    minHeight: 44,
    minWidth: 44,
    justifyContent: "center",
  },
  closeText: {
    color: Colors.ink,
    fontSize: 18,
    fontWeight: "900",
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  modal: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    padding: 20,
  },
  overlay: {
    backgroundColor: "rgba(0,0,0,0.4)",
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  title: {
    color: Colors.ink,
    fontSize: 20,
    fontWeight: "900",
  },
});
