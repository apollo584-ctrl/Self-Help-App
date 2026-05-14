import { Link, router } from "expo-router";
import { ArrowRight, CheckCircle2, Circle, Clock3, Heart, Leaf, ListChecks, Smile, User, Wind } from "lucide-react-native";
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
import type { GratitudeEntry, MoodEntry, MoodScore, RoutineCompletion } from "@/types";
import { getRoutineTypeForNow } from "@/utils/date";
import { createId } from "@/utils/id";
import { getLocalDateKey, getRoutineStepsForDate, isRoutineCompleteForDate } from "@/utils/routineProgress";
import { calculateStreak } from "@/utils/streak";

/** Renders the Bloom home dashboard. */
export default function HomeScreen(): JSX.Element {
  const [gratitudeText, setGratitudeText] = useState<string>("");
  const [feedback, setFeedback] = useState<string>("");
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
  const dayStart = getDayStartMs();
  const dayEnd = dayStart + 86_400_000;
  const todayMoodEntries = moodEntries.filter((entry) => entry.timestamp >= dayStart && entry.timestamp < dayEnd);
  const todayGratitudeEntries = gratitudeEntries.filter((entry) => entry.timestamp >= dayStart && entry.timestamp < dayEnd);
  const todayRoutineCompletions = completions.filter((completion) => completion.completedDate === today);
  const latestMoodToday = todayMoodEntries[0] ?? null;
  const latestGratitudeToday = todayGratitudeEntries[0] ?? null;
  const completedStepCount = routineSteps.filter((step) => step.completed).length;
  const routineProgressText = `${completedStepCount} of ${routineSteps.length} ${UI_TEXT.home.routineProgressDetail}`;
  const nextAction = getNextAction({
    hasMoodToday: latestMoodToday !== null,
    hasGratitudeToday: latestGratitudeToday !== null,
    routineComplete,
  });
  const timelineItems = getTimelineItems({
    moodEntries: todayMoodEntries,
    gratitudeEntries: todayGratitudeEntries,
    completions: todayRoutineCompletions,
  });

  function addQuickMood(score: MoodScore): void {
    addMoodEntry({
      id: createId("mood"),
      timestamp: Date.now(),
      score,
      emoji: UI_TEXT.mood.scaleEmojis[score - 1],
      note: null,
      promptId: null,
    });
    setFeedback(UI_TEXT.home.quickMoodSaved);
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
    setFeedback(UI_TEXT.home.quickGratitudeSaved);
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

        <View style={styles.commandCenter}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeading}>{UI_TEXT.home.commandCenterTitle}</Text>
            <Text style={styles.sectionMeta}>{UI_TEXT.common.today}</Text>
          </View>
          <View style={styles.commandGrid}>
            <StatusCard
              complete={latestMoodToday !== null}
              detail={
                latestMoodToday === null
                  ? UI_TEXT.home.nextMoodAction
                  : `${latestMoodToday.emoji} ${UI_TEXT.mood.scaleLabels[latestMoodToday.score - 1]}`
              }
              icon="mood"
              title={UI_TEXT.tabs.mood}
              value={latestMoodToday === null ? UI_TEXT.home.moodPending : UI_TEXT.home.moodDone}
            />
            <StatusCard
              complete={latestGratitudeToday !== null}
              detail={
                latestGratitudeToday === null ? UI_TEXT.home.nextGratitudeAction : latestGratitudeToday.items.join(", ")
              }
              icon="gratitude"
              title={UI_TEXT.tabs.gratitude}
              value={latestGratitudeToday === null ? UI_TEXT.home.gratitudePending : UI_TEXT.home.gratitudeDone}
            />
            <StatusCard
              complete={routineComplete}
              detail={routineProgressText}
              icon="routine"
              title={UI_TEXT.tabs.routine}
              value={routineComplete ? UI_TEXT.home.completeStatus : UI_TEXT.home.incompleteStatus}
            />
          </View>

          <View style={styles.appLikeGrid}>
            <Pressable
              accessibilityLabel={UI_TEXT.home.nextActionTitle}
              accessibilityRole="button"
              onPress={() => router.push(nextAction.href)}
              style={styles.nextActionCard}
            >
              <View>
                <Text style={styles.nextActionEyebrow}>{UI_TEXT.home.nextActionTitle}</Text>
                <Text style={styles.nextActionText}>{nextAction.label}</Text>
              </View>
              <View style={styles.nextActionIcon}>
                <ArrowRight color={Colors.white} size={22} />
              </View>
            </Pressable>

            <View style={styles.timelineCard}>
              <View style={styles.timelineHeader}>
                <Text style={styles.timelineTitle}>{UI_TEXT.home.timelineTitle}</Text>
                <Clock3 color={Colors.grayMed} size={18} />
              </View>
              {timelineItems.length === 0 ? (
                <Text style={styles.timelineEmpty}>{UI_TEXT.home.timelineEmpty}</Text>
              ) : (
                <View style={styles.timelineList}>
                  {timelineItems.map((item) => (
                    <TimelineRow item={item} key={item.id} />
                  ))}
                </View>
              )}
            </View>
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

        {feedback.length > 0 ? (
          <View style={styles.feedbackBanner}>
            <CheckCircle2 color={Colors.teal} size={20} />
            <Text style={styles.feedbackText}>{feedback}</Text>
          </View>
        ) : null}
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

type HomeRoute = "/mood" | "/gratitude" | "/routine" | "/breathe";

interface NextAction {
  href: HomeRoute;
  label: string;
}

interface NextActionInput {
  hasGratitudeToday: boolean;
  hasMoodToday: boolean;
  routineComplete: boolean;
}

function getNextAction({ hasGratitudeToday, hasMoodToday, routineComplete }: NextActionInput): NextAction {
  if (!hasMoodToday) {
    return { href: "/mood", label: UI_TEXT.home.nextMoodAction };
  }

  if (!hasGratitudeToday) {
    return { href: "/gratitude", label: UI_TEXT.home.nextGratitudeAction };
  }

  if (!routineComplete) {
    return { href: "/routine", label: UI_TEXT.home.nextRoutineAction };
  }

  return { href: "/breathe", label: UI_TEXT.home.nextBreatheAction };
}

function getDayStartMs(): number {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}

interface TimelineItem {
  detail: string;
  icon: "mood" | "gratitude" | "routine";
  id: string;
  timestamp: number;
  title: string;
}

interface TimelineInput {
  completions: RoutineCompletion[];
  gratitudeEntries: GratitudeEntry[];
  moodEntries: MoodEntry[];
}

function getTimelineItems({ completions, gratitudeEntries, moodEntries }: TimelineInput): TimelineItem[] {
  const moodItems = moodEntries.map((entry) => ({
    detail: entry.note ?? `${entry.emoji} ${UI_TEXT.mood.scaleLabels[entry.score - 1]}`,
    icon: "mood" as const,
    id: `mood-${entry.id}`,
    timestamp: entry.timestamp,
    title: UI_TEXT.tabs.mood,
  }));
  const gratitudeItems = gratitudeEntries.map((entry) => ({
    detail: entry.items.join(", "),
    icon: "gratitude" as const,
    id: `gratitude-${entry.id}`,
    timestamp: entry.timestamp,
    title: UI_TEXT.tabs.gratitude,
  }));
  const routineItems = completions.map((completion) => ({
    detail: UI_TEXT.home.completeStatus,
    icon: "routine" as const,
    id: `routine-${completion.id}`,
    timestamp: completion.timestamp,
    title: completion.routineType === "morning" ? UI_TEXT.routine.morningTitle : UI_TEXT.routine.eveningTitle,
  }));

  return [...moodItems, ...gratitudeItems, ...routineItems].sort((a, b) => b.timestamp - a.timestamp).slice(0, 5);
}

function formatTimelineTime(timestamp: number): string {
  return new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit" }).format(new Date(timestamp));
}

interface StatusCardProps {
  complete: boolean;
  detail: string;
  icon: "mood" | "gratitude" | "routine";
  title: string;
  value: string;
}

function StatusCard({ complete, detail, icon, title, value }: StatusCardProps): JSX.Element {
  const Icon = icon === "mood" ? Smile : icon === "gratitude" ? Heart : ListChecks;
  const iconColor = icon === "gratitude" ? Colors.warm : icon === "routine" ? Colors.purple : Colors.teal;

  return (
    <View style={styles.statusCard}>
      <View style={styles.statusTopRow}>
        <View style={[styles.statusIcon, { backgroundColor: complete ? Colors.tealLight : Colors.grayLight }]}>
          <Icon color={iconColor} size={22} />
        </View>
        {complete ? <CheckCircle2 color={Colors.teal} size={22} /> : <Circle color={Colors.grayMed} size={22} />}
      </View>
      <Text style={styles.statusTitle}>{title}</Text>
      <Text style={styles.statusValue}>{value}</Text>
      <Text numberOfLines={2} style={styles.statusDetail}>
        {detail}
      </Text>
    </View>
  );
}

interface TimelineRowProps {
  item: TimelineItem;
}

function TimelineRow({ item }: TimelineRowProps): JSX.Element {
  const Icon = item.icon === "mood" ? Smile : item.icon === "gratitude" ? Heart : ListChecks;
  const iconColor = item.icon === "gratitude" ? Colors.warm : item.icon === "routine" ? Colors.purple : Colors.teal;

  return (
    <View style={styles.timelineRow}>
      <View style={styles.timelineIcon}>
        <Icon color={iconColor} size={18} />
      </View>
      <View style={styles.timelineCopy}>
        <Text style={styles.timelineItemTitle}>{item.title}</Text>
        <Text numberOfLines={2} style={styles.timelineDetail}>
          {item.detail}
        </Text>
      </View>
      <Text style={styles.timelineTime}>{formatTimelineTime(item.timestamp)}</Text>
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
  appLikeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 18,
    marginTop: 18,
  },
  commandCenter: {
    marginTop: 26,
  },
  commandGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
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
  feedbackBanner: {
    alignItems: "center",
    backgroundColor: Colors.white,
    borderColor: Colors.tealLight,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    gap: 10,
    marginTop: 16,
    padding: 14,
  },
  feedbackText: {
    color: Colors.grayDark,
    fontSize: 15,
    fontWeight: "800",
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
  nextActionCard: {
    alignItems: "center",
    backgroundColor: Colors.ink,
    borderRadius: 8,
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: 150,
    minWidth: 280,
    padding: 22,
  },
  nextActionIcon: {
    alignItems: "center",
    backgroundColor: Colors.warm,
    borderRadius: 999,
    height: 46,
    justifyContent: "center",
    width: 46,
  },
  nextActionEyebrow: {
    color: Colors.warm,
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase",
  },
  nextActionText: {
    color: Colors.white,
    fontSize: 25,
    fontWeight: "900",
    lineHeight: 31,
    marginTop: 8,
    maxWidth: 360,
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
  sectionHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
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
  sectionMeta: {
    color: Colors.grayMed,
    fontSize: 14,
    fontWeight: "900",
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
  statusCard: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    flex: 1,
    minWidth: 220,
    padding: 18,
  },
  statusDetail: {
    color: Colors.grayMed,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },
  statusIcon: {
    alignItems: "center",
    borderRadius: 8,
    height: 44,
    justifyContent: "center",
    width: 44,
  },
  statusTitle: {
    color: Colors.grayMed,
    fontSize: 13,
    fontWeight: "900",
    marginTop: 14,
    textTransform: "uppercase",
  },
  statusTopRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statusValue: {
    color: Colors.ink,
    fontSize: 22,
    fontWeight: "900",
    marginTop: 6,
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
  timelineCard: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    flex: 1.3,
    minHeight: 150,
    minWidth: 320,
    padding: 20,
  },
  timelineCopy: {
    flex: 1,
    gap: 2,
  },
  timelineDetail: {
    color: Colors.grayMed,
    fontSize: 14,
    lineHeight: 20,
  },
  timelineEmpty: {
    color: Colors.grayMed,
    fontSize: 15,
    lineHeight: 23,
    marginTop: 16,
  },
  timelineHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  timelineIcon: {
    alignItems: "center",
    backgroundColor: Colors.grayLight,
    borderRadius: 8,
    height: 36,
    justifyContent: "center",
    width: 36,
  },
  timelineItemTitle: {
    color: Colors.ink,
    fontSize: 15,
    fontWeight: "900",
  },
  timelineList: {
    gap: 12,
    marginTop: 16,
  },
  timelineRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: 12,
  },
  timelineTime: {
    color: Colors.grayMed,
    fontSize: 12,
    fontWeight: "800",
  },
  timelineTitle: {
    color: Colors.ink,
    fontSize: 19,
    fontWeight: "900",
  },
});
