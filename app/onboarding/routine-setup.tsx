import { router } from "expo-router";
import { Bell } from "lucide-react-native";
import { ScrollView, StyleSheet, Text, TextInput, useWindowDimensions, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Colors } from "@/constants/colors";
import { UI_TEXT } from "@/constants/content";
import { useUserStore } from "@/store/userStore";
import { requestNotificationPermissions } from "@/utils/notifications";

/** Renders routine time setup and notification permission timing. */
export default function RoutineSetupScreen(): JSX.Element {
  const profile = useUserStore((state) => state.profile);
  const updateProfile = useUserStore((state) => state.updateProfile);
  const { width } = useWindowDimensions();
  const isNarrow = width < 620;

  async function continueToFirstCheckIn(): Promise<void> {
    await requestNotificationPermissions();
    router.push("/onboarding/first-checkin");
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.screenContent}>
      <View style={[styles.panel, isNarrow ? styles.panelNarrow : null]}>
        <View style={styles.iconBadge}>
          <Bell color={Colors.white} size={24} />
        </View>
        <Text style={styles.kicker}>{UI_TEXT.tabs.routine}</Text>
        <Text style={[styles.title, isNarrow ? styles.titleNarrow : null]}>{UI_TEXT.onboarding.routineTitle}</Text>
        <Text style={[styles.body, isNarrow ? styles.bodyNarrow : null]}>{UI_TEXT.onboarding.notificationPrompt}</Text>
      </View>
      <View style={[styles.form, isNarrow ? styles.formNarrow : null]}>
        <View style={styles.field}>
          <Text style={styles.label}>{UI_TEXT.profile.morningTime}</Text>
          <TextInput
            accessibilityLabel={UI_TEXT.profile.morningTime}
            style={styles.input}
            onChangeText={(preferredMorningTime) => updateProfile({ preferredMorningTime })}
            placeholder={UI_TEXT.profile.morningTime}
            placeholderTextColor={Colors.grayMed}
            value={profile.preferredMorningTime ?? ""}
          />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>{UI_TEXT.profile.eveningTime}</Text>
          <TextInput
            accessibilityLabel={UI_TEXT.profile.eveningTime}
            style={styles.input}
            onChangeText={(preferredEveningTime) => updateProfile({ preferredEveningTime })}
            placeholder={UI_TEXT.profile.eveningTime}
            placeholderTextColor={Colors.grayMed}
            value={profile.preferredEveningTime ?? ""}
          />
        </View>
      </View>
      <View style={styles.action}>
        <Button accessibilityLabel={UI_TEXT.common.continue} onPress={continueToFirstCheckIn}>
          {UI_TEXT.common.continue}
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  action: {
    alignSelf: "center",
    marginTop: 26,
    maxWidth: 420,
    width: "100%",
  },
  body: {
    color: Colors.navyLight,
    fontSize: 18,
    lineHeight: 28,
    marginTop: 16,
  },
  bodyNarrow: {
    fontSize: 16,
    lineHeight: 25,
  },
  field: {
    flex: 1,
    gap: 8,
  },
  form: {
    alignSelf: "center",
    backgroundColor: Colors.white,
    borderRadius: 8,
    flexDirection: "row",
    gap: 16,
    marginTop: 24,
    maxWidth: 780,
    padding: 24,
    shadowColor: Colors.navy,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.12,
    shadowRadius: 30,
    width: "100%",
  },
  formNarrow: {
    flexDirection: "column",
  },
  iconBadge: {
    alignItems: "center",
    backgroundColor: Colors.purple,
    borderRadius: 8,
    height: 48,
    justifyContent: "center",
    marginBottom: 18,
    width: 48,
  },
  input: {
    backgroundColor: Colors.grayLight,
    borderRadius: 8,
    color: Colors.grayDark,
    minHeight: 48,
    paddingHorizontal: 16,
  },
  kicker: {
    color: Colors.warm,
    fontSize: 13,
    fontWeight: "900",
    textTransform: "uppercase",
  },
  label: {
    color: Colors.ink,
    fontSize: 15,
    fontWeight: "800",
  },
  panel: {
    alignSelf: "center",
    backgroundColor: Colors.ink,
    borderRadius: 8,
    maxWidth: 920,
    paddingHorizontal: 42,
    paddingVertical: 46,
    width: "100%",
  },
  panelNarrow: {
    paddingHorizontal: 24,
    paddingVertical: 30,
  },
  screen: {
    backgroundColor: Colors.mist,
    flex: 1,
  },
  screenContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
  },
  title: {
    color: Colors.white,
    fontSize: 48,
    fontWeight: "900",
    lineHeight: 54,
    marginTop: 12,
  },
  titleNarrow: {
    fontSize: 34,
    lineHeight: 40,
  },
});
