import { Link, router } from "expo-router";
import { Heart, Leaf, ListChecks, Smile, User, Wind } from "lucide-react-native";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmojiScale } from "@/components/ui/EmojiScale";
import { Page } from "@/components/ui/Page";
import { Colors } from "@/constants/colors";
import { AFFIRMATIONS, UI_TEXT } from "@/constants/content";
import { useGratitudeStore } from "@/store/gratitudeStore";
import { useMoodStore } from "@/store/moodStore";
import { useRoutineStore } from "@/store/routineStore";
import { useUserStore } from "@/store/userStore";
import type { MoodScore } from "@/types";
import { getRoutineTypeForNow } from "@/utils/date";
import { createId } from "@/utils/id";
import { getLocalDateKey, getRoutineStepsForDate, isRoutineCompleteForDate } from "@/utils/routineProgress";
import { calculateStreak } from "@/utils/streak";

/** Renders the Bloom home dashboard. */
export default function HomeScreen(): JSX.Element {
  const [gratitudeText, setGratitudeText] = useState<string>("");
  const profile = useUserStore((state) => state.profile);
  const moodEntries = useMoodStore((state) => state.entries);
  const gratitudeEntries = useGratitudeStore((state) => state.entries);
  const addMoodEntry = useMoodStore((state) => state.addEntry);
  const addGratitudeEntry = useGratitudeStore((state) => state.addEntry);
  const completions = useRoutineStore((state) => state.completions);
  const morningSteps = useRoutineStore((state) => state.morningSteps);
  const eveningSteps = useRoutineStore((state) => state.eveningSteps);
  const morningProgressDate = useRoutineStore((state) => state.morningProgressDate);
  const eveningProgressDate = useRoutineStore((state) => state.eveningProgressDate);
  const routineType = getRoutineTypeForNow();
  const today = getLocalDateKey();
  const routineBaseSteps = routineType === "morning" ? morningSteps : eveningSteps;
  const routineProgressDate = routineType === "morning" ? morningProgressDate : eveningProgressDate;
  const routineSteps = getRoutineStepsForDate(routineBaseSteps, routineProgressDate, today);
  const routineComplete = isRoutineCompleteForDate(routineSteps, routineProgressDate, today);
  const routineCompletions = completions.filter((completion) => completion.routineType === routineType);
  const streak = calculateStreak(routineCompletions);
  const affirmation = useMemo(() => AFFIRMATIONS[new Date().getDate() % AFFIRMATIONS.length], []);
  const greeting = routineType === "morning" ? UI_TEXT.home.morningGreeting : UI_TEXT.home.eveningGreeting;

  function addQuickMood(score: MoodScore): void {
    addMoodEntry({
      id: createId("mood"),
      timestamp: Date.now(),
      score,
      emoji: UI_TEXT.mood.scaleEmojis[score - 1],
      note: null,
      promptId: null,
    });
  }

  function addQuickGratitude(): void {
    const trimmed = gratitudeText.trim();
    if (trimmed.length === 0) {
      return;
    }

    addGratitudeEntry({
      id: createId("gratitude"),
      timestamp: Date.now(),
      items: [trimmed],
      note: null,
    });
    setGratitudeText("");
  }

  return (
    <View style={styles.screen}>
      <Page>
        <View style={styles.topBar}>
          <View style={styles.brandRow}>
            <View style={styles.logo}>
              <Leaf color={Colors.white} size={22} />
            </View>
            <View>
              <Text style={styles.kicker}>{UI_TEXT.home.heroKicker}</Text>
              <Text style={styles.brand}>{UI_TEXT.appName}</Text>
            </View>
          </View>
          <Link href="/profile" asChild>
            <Pressable accessibilityLabel={UI_TEXT.home.profileAction} accessibilityRole="button" style={styles.profileButton}>
              <User color={Colors.grayDark} size={22} />
            </Pressable>
          </Link>
        </View>

        <View style={styles.heroGrid}>
          <View style={styles.hero}>
            <Text style={styles.heroKicker}>
              {greeting}, {profile.name}
            </Text>
            <Text style={styles.heroTitle}>{UI_TEXT.home.heroTitle}</Text>
            <Text style={styles.heroBody}>{UI_TEXT.home.heroBody}</Text>
            <View style={styles.statsRow}>
              <StatTile icon="mood" label={UI_TEXT.home.moodCountLabel} value={moodEntries.length.toString()} />
              <StatTile icon="gratitude" label={UI_TEXT.home.gratitudeCountLabel} value={gratitudeEntries.length.toString()} />
              <StatTile icon="routine" label={UI_TEXT.home.routineCountLabel} value={completions.length.toString()} />
            </View>
          </View>

          <View style={styles.dailyCard}>
            <Card tone={routineType === "morning" ? "teal" : "purple"}>
              <Text style={styles.cardEyebrow}>{UI_TEXT.home.dailyCardTitle}</Text>
              <Text style={styles.dailyTitle}>{routineType === "morning" ? UI_TEXT.common.morning : UI_TEXT.common.evening}</Text>
              <View style={styles.streakBox}>
                <Text style={styles.streakNumber}>{streak}</Text>
                <Text style={styles.streakLabel}>{UI_TEXT.home.streakLabel}</Text>
              </View>
              <Text style={styles.statusText}>{routineComplete ? UI_TEXT.home.completeStatus : UI_TEXT.home.incompleteStatus}</Text>
              <Text style={styles.affirmation}>{affirmation}</Text>
            </Card>
          </View>
        </View>

        <View style={styles.quickGrid}>
          <View style={styles.quickPanel}>
            <SectionTitle icon="mood" title={UI_TEXT.home.moodQuickAdd} />
            <Card>
              <EmojiScale selectedScore={null} onSelect={addQuickMood} />
            </Card>
          </View>

          <View style={styles.quickPanel}>
            <SectionTitle icon="gratitude" title={UI_TEXT.home.gratitudeQuickAdd} />
            <Card>
              <View style={styles.formStack}>
                <TextInput
                  accessibilityLabel={UI_TEXT.home.gratitudeQuickAdd}
                  onChangeText={setGratitudeText}
                  placeholder={UI_TEXT.home.gratitudePlaceholder}
                  placeholderTextColor={Colors.grayMed}
                  style={styles.input}
                  value={gratitudeText}
                />
                <Button accessibilityLabel={UI_TEXT.gratitude.saveEntry} onPress={addQuickGratitude}>
                  {UI_TEXT.common.save}
                </Button>
              </View>
            </Card>
          </View>
        </View>
      </Page>

      <Pressable
        accessibilityLabel={UI_TEXT.home.breatheAction}
        accessibilityRole="button"
        onPress={() => router.push("/breathe")}
        style={styles.fab}
      >
        <Wind color={Colors.white} size={28} />
      </Pressable>
    </View>
  );
}

interface StatTileProps {
  icon: "mood" | "gratitude" | "routine";
  label: string;
  value: string;
}

function StatTile({ icon, label, value }: StatTileProps): JSX.Element {
  const iconColor = icon === "gratitude" ? Colors.warm : Colors.teal;
  const Icon = icon === "mood" ? Smile : icon === "gratitude" ? Heart : ListChecks;

  return (
    <View style={styles.statTile}>
      <Icon color={iconColor} size={20} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

interface SectionTitleProps {
  icon: "mood" | "gratitude";
  title: string;
}

function SectionTitle({ icon, title }: SectionTitleProps): JSX.Element {
  const Icon = icon === "mood" ? Smile : Heart;
  const tone = icon === "mood" ? Colors.tealLight : Colors.warmLight;
  const iconColor = icon === "mood" ? Colors.teal : Colors.warm;

  return (
    <View style={styles.sectionTitle}>
      <View style={[styles.sectionIcon, { backgroundColor: tone }]}>
        <Icon color={iconColor} size={22} />
      </View>
      <Text style={styles.sectionHeading}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  affirmation: {
    color: Colors.grayDark,
    fontSize: 15,
    lineHeight: 23,
    marginTop: 16,
  },
  brand: {
    color: Colors.ink,
    fontSize: 22,
    fontWeight: "900",
  },
  brandRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: 12,
  },
  cardEyebrow: {
    color: Colors.grayMed,
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase",
  },
  dailyCard: {
    minWidth: 290,
  },
  dailyTitle: {
    color: Colors.ink,
    fontSize: 30,
    fontWeight: "900",
    marginTop: 8,
  },
  fab: {
    alignItems: "center",
    backgroundColor: Colors.warm,
    borderRadius: 999,
    bottom: 28,
    height: 64,
    justifyContent: "center",
    position: "absolute",
    right: 24,
    shadowColor: Colors.navy,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.18,
    shadowRadius: 30,
    width: 64,
  },
  formStack: {
    gap: 14,
  },
  hero: {
    backgroundColor: Colors.ink,
    borderRadius: 8,
    flex: 1,
    padding: 42,
  },
  heroBody: {
    color: Colors.navyLight,
    fontSize: 18,
    lineHeight: 29,
    marginTop: 18,
    maxWidth: 720,
  },
  heroGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 24,
  },
  heroKicker: {
    color: Colors.warm,
    fontSize: 13,
    fontWeight: "900",
    textTransform: "uppercase",
  },
  heroTitle: {
    color: Colors.white,
    fontSize: 56,
    fontWeight: "900",
    lineHeight: 62,
    marginTop: 16,
    maxWidth: 780,
  },
  input: {
    backgroundColor: Colors.grayLight,
    borderRadius: 8,
    color: Colors.grayDark,
    minHeight: 54,
    paddingHorizontal: 16,
  },
  kicker: {
    color: Colors.teal,
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase",
  },
  logo: {
    alignItems: "center",
    backgroundColor: Colors.teal,
    borderRadius: 8,
    height: 46,
    justifyContent: "center",
    width: 46,
  },
  profileButton: {
    alignItems: "center",
    backgroundColor: Colors.white,
    borderRadius: 8,
    height: 46,
    justifyContent: "center",
    width: 46,
  },
  quickGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 24,
    marginTop: 24,
  },
  quickPanel: {
    flex: 1,
    minWidth: 320,
  },
  screen: {
    backgroundColor: Colors.mist,
    flex: 1,
  },
  sectionHeading: {
    color: Colors.ink,
    fontSize: 24,
    fontWeight: "900",
  },
  sectionIcon: {
    alignItems: "center",
    borderRadius: 8,
    height: 42,
    justifyContent: "center",
    width: 42,
  },
  sectionTitle: {
    alignItems: "center",
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  statLabel: {
    color: Colors.navyLight,
    fontSize: 13,
    marginTop: 4,
  },
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 30,
  },
  statTile: {
    backgroundColor: "rgba(255,255,255,0.10)",
    borderRadius: 8,
    flex: 1,
    minWidth: 150,
    padding: 16,
  },
  statValue: {
    color: Colors.white,
    fontSize: 30,
    fontWeight: "900",
    marginTop: 10,
  },
  statusText: {
    color: Colors.grayDark,
    fontWeight: "800",
    marginTop: 18,
  },
  streakBox: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    marginTop: 18,
    padding: 16,
  },
  streakLabel: {
    color: Colors.grayMed,
    fontSize: 13,
    fontWeight: "800",
    marginTop: 4,
  },
  streakNumber: {
    color: Colors.teal,
    fontSize: 48,
    fontWeight: "900",
  },
  topBar: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 22,
  },
});
