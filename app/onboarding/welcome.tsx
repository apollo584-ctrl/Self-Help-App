import { router } from "expo-router";
import { Leaf } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/colors";
import { UI_TEXT } from "@/constants/content";

/** Renders the first onboarding welcome step. */
export default function WelcomeScreen(): JSX.Element {
  return (
    <View style={styles.screen}>
      <View style={styles.shell}>
        <View style={styles.brandRow}>
          <View style={styles.logo}>
            <Leaf color={Colors.white} size={24} />
          </View>
          <View>
            <Text style={styles.kicker}>{UI_TEXT.home.heroKicker}</Text>
            <Text style={styles.brand}>{UI_TEXT.appName}</Text>
          </View>
        </View>
        <View style={styles.hero}>
          <Text style={styles.title}>{UI_TEXT.home.heroTitle}</Text>
          <Text style={styles.body}>{UI_TEXT.onboarding.welcomeBody}</Text>
          <Pressable
            accessibilityLabel={UI_TEXT.common.continue}
            accessibilityRole="button"
            onPress={() => router.push("/onboarding/focus")}
            style={styles.action}
          >
            <Text style={styles.actionText}>{UI_TEXT.common.continue}</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  action: {
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: Colors.warm,
    borderRadius: 8,
    marginTop: 34,
    minHeight: 48,
    paddingHorizontal: 28,
    paddingVertical: 14,
  },
  actionText: {
    color: Colors.ink,
    fontSize: 16,
    fontWeight: "800",
  },
  body: {
    color: Colors.navyLight,
    fontSize: 20,
    lineHeight: 32,
    marginTop: 20,
    maxWidth: 680,
  },
  brand: {
    color: Colors.white,
    fontSize: 22,
    fontWeight: "900",
  },
  brandRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: 14,
  },
  hero: {
    marginTop: 80,
  },
  kicker: {
    color: Colors.warm,
    fontSize: 13,
    fontWeight: "900",
    textTransform: "uppercase",
  },
  logo: {
    alignItems: "center",
    backgroundColor: Colors.teal,
    borderRadius: 8,
    height: 48,
    justifyContent: "center",
    width: 48,
  },
  screen: {
    backgroundColor: Colors.mist,
    flex: 1,
    padding: 24,
  },
  shell: {
    alignSelf: "center",
    backgroundColor: Colors.ink,
    borderRadius: 8,
    flex: 1,
    maxWidth: 1180,
    padding: 42,
    width: "100%",
  },
  title: {
    color: Colors.white,
    fontSize: 72,
    fontWeight: "900",
    lineHeight: 78,
    maxWidth: 840,
  },
});
