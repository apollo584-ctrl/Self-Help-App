import { useMemo, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Page, PageHeader } from "@/components/ui/Page";
import { Colors } from "@/constants/colors";
import { UI_TEXT } from "@/constants/content";
import { useGratitudeStore } from "@/store/gratitudeStore";
import { useMoodStore } from "@/store/moodStore";
import { useRoutineStore } from "@/store/routineStore";
import { useUserStore } from "@/store/userStore";
import { writeLocalExport } from "@/utils/storage";
import { calculateLongestStreak, calculateStreak } from "@/utils/streak";

/** Renders profile, settings, and offline data export. */
export default function ProfileScreen(): JSX.Element {
  const profile = useUserStore((state) => state.profile);
  const updateProfile = useUserStore((state) => state.updateProfile);
  const moodEntries = useMoodStore((state) => state.entries);
  const gratitudeEntries = useGratitudeStore((state) => state.entries);
  const completions = useRoutineStore((state) => state.completions);
  const [exportPreview, setExportPreview] = useState<string>("");
  const [exportStatus, setExportStatus] = useState<string>("");
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const currentStreak = calculateStreak(completions);
  const longestStreak = calculateLongestStreak(completions);
  const totalCheckIns = moodEntries.length + gratitudeEntries.length + completions.length;
  const morningTime = profile.preferredMorningTime ?? "";
  const eveningTime = profile.preferredEveningTime ?? "";
  const exportSummary = useMemo(() => exportPreview.slice(0, 600), [exportPreview]);

  async function exportData(): Promise<void> {
    setIsExporting(true);
    setExportStatus(UI_TEXT.profile.exportInProgress);

    try {
      const result = await writeLocalExport({
        exportedAt: new Date().toISOString(),
        profile,
        moodEntries,
        gratitudeEntries,
        routineCompletions: completions,
      });

      setExportPreview(result.json);
      setExportStatus(`${UI_TEXT.profile.exportSuccessPrefix} ${result.fileName}`);
    } catch {
      setExportStatus(UI_TEXT.profile.exportFailure);
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <Page>
      <PageHeader eyebrow={UI_TEXT.profile.title} title={UI_TEXT.common.privacy} body={UI_TEXT.profile.premiumBody} />
      <View style={styles.card}>
        <Text style={styles.label}>{UI_TEXT.profile.nameLabel}</Text>
        <TextInput
          accessibilityLabel={UI_TEXT.profile.nameLabel}
          onChangeText={(name) => updateProfile({ name })}
          placeholder={UI_TEXT.profile.nameLabel}
          placeholderTextColor={Colors.grayMed}
          style={styles.input}
          value={profile.name}
        />
      </View>

      <View style={styles.block}>
        <Card tone="navy">
          <Text style={styles.cardTitle}>{UI_TEXT.profile.statsTitle}</Text>
          <Text style={styles.statText}>
            {UI_TEXT.profile.currentStreak}: {currentStreak}
          </Text>
          <Text style={styles.statText}>
            {UI_TEXT.profile.longestStreak}: {longestStreak}
          </Text>
          <Text style={styles.statText}>
            {UI_TEXT.profile.totalCheckIns}: {totalCheckIns}
          </Text>
        </Card>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>{UI_TEXT.profile.notificationTitle}</Text>
        <Text style={styles.fieldLabel}>{UI_TEXT.profile.morningTime}</Text>
        <TextInput
          accessibilityLabel={UI_TEXT.profile.morningTime}
          onChangeText={(preferredMorningTime) => updateProfile({ preferredMorningTime })}
          placeholder={UI_TEXT.profile.morningTime}
          placeholderTextColor={Colors.grayMed}
          style={styles.input}
          value={morningTime}
        />
        <Text style={styles.fieldLabel}>{UI_TEXT.profile.eveningTime}</Text>
        <TextInput
          accessibilityLabel={UI_TEXT.profile.eveningTime}
          onChangeText={(preferredEveningTime) => updateProfile({ preferredEveningTime })}
          placeholder={UI_TEXT.profile.eveningTime}
          placeholderTextColor={Colors.grayMed}
          style={styles.input}
          value={eveningTime}
        />
      </View>

      <View style={styles.block}>
        <Card tone="purple">
          <Text style={styles.cardTitle}>{UI_TEXT.profile.premiumTitle}</Text>
          <Text style={styles.body}>{UI_TEXT.profile.premiumBody}</Text>
        </Card>
      </View>

      <View style={styles.card}>
        <Text style={styles.body}>{UI_TEXT.common.privacy}</Text>
        <View style={styles.exportButton}>
          <Button accessibilityLabel={UI_TEXT.profile.exportData} disabled={isExporting} onPress={() => void exportData()}>
            {isExporting ? UI_TEXT.profile.exportInProgress : UI_TEXT.profile.exportData}
          </Button>
        </View>
        {exportStatus.length > 0 ? <Text style={styles.exportStatus}>{exportStatus}</Text> : null}
        {exportPreview.length > 0 ? <Text style={styles.exportPreview}>{exportSummary}</Text> : null}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  block: {
    marginTop: 24,
  },
  body: {
    color: Colors.grayMed,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    marginTop: 24,
    padding: 22,
    shadowColor: Colors.navy,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.12,
    shadowRadius: 30,
  },
  cardTitle: {
    color: Colors.ink,
    fontSize: 22,
    fontWeight: "900",
  },
  exportButton: {
    marginTop: 16,
  },
  exportPreview: {
    color: Colors.grayMed,
    fontFamily: "monospace",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 16,
  },
  exportStatus: {
    color: Colors.ink,
    fontSize: 14,
    fontWeight: "800",
    marginTop: 14,
  },
  fieldLabel: {
    color: Colors.ink,
    fontWeight: "800",
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: Colors.grayLight,
    borderRadius: 8,
    color: Colors.grayDark,
    minHeight: 48,
    paddingHorizontal: 16,
  },
  label: {
    color: Colors.ink,
    fontWeight: "800",
    marginBottom: 8,
  },
  statText: {
    color: Colors.grayMed,
    fontSize: 15,
    marginTop: 10,
  },
});
