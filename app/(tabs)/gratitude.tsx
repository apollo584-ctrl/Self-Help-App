import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { GratitudeEntryRow } from "@/components/gratitude/GratitudeEntryRow";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Page, PageHeader } from "@/components/ui/Page";
import { Colors } from "@/constants/colors";
import { THOUGHT_REFRAMES, UI_TEXT } from "@/constants/content";
import { useGratitudeStore } from "@/store/gratitudeStore";
import { createId } from "@/utils/id";

type GratitudeTab = "today" | "library" | "reframe";

const GRATITUDE_TABS: GratitudeTab[] = ["today", "library", "reframe"];
const GRATITUDE_TAB_LABELS: Record<GratitudeTab, string> = {
  today: UI_TEXT.gratitude.todayTitle,
  library: UI_TEXT.gratitude.library,
  reframe: UI_TEXT.gratitude.reframe,
};

/** Renders gratitude capture, library search, and reframing. */
export default function GratitudeScreen(): JSX.Element {
  const [tab, setTab] = useState<GratitudeTab>("today");
  const [items, setItems] = useState<string[]>(["", "", ""]);
  const [note, setNote] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [thought, setThought] = useState<string>("");
  const entries = useGratitudeStore((state) => state.entries);
  const addEntry = useGratitudeStore((state) => state.addEntry);
  const searchEntries = useGratitudeStore((state) => state.searchEntries);
  const searchedEntries = searchEntries(searchQuery);
  const onThisDayEntry = useMemo(() => {
    const today = new Date();
    return entries.find((entry) => {
      const entryDate = new Date(entry.timestamp);
      return (
        entryDate.getFullYear() < today.getFullYear() &&
        entryDate.getMonth() === today.getMonth() &&
        entryDate.getDate() === today.getDate()
      );
    });
  }, [entries]);
  const reframe = useMemo(() => {
    const normalizedThought = thought.trim().toLowerCase();
    return (
      THOUGHT_REFRAMES.find((item) => normalizedThought.length > 0 && item.negative.toLowerCase().includes(normalizedThought)) ??
      THOUGHT_REFRAMES[0]
    );
  }, [thought]);

  function updateItem(index: number, value: string): void {
    setItems((currentItems) => currentItems.map((item, itemIndex) => (itemIndex === index ? value : item)));
  }

  function saveEntry(): void {
    const cleanedItems = items.map((item) => item.trim()).filter((item) => item.length > 0).slice(0, 3);
    if (cleanedItems.length === 0) {
      return;
    }

    addEntry({
      id: createId("gratitude"),
      timestamp: Date.now(),
      items: cleanedItems,
      note: note.trim().length > 0 ? note.trim() : null,
    });
    setItems(["", "", ""]);
    setNote("");
  }

  return (
    <Page>
      <PageHeader eyebrow={UI_TEXT.tabs.gratitude} title={UI_TEXT.gratitude.title} body={UI_TEXT.home.heroBody} />
      <View style={styles.tabs}>
        {GRATITUDE_TABS.map((item) => (
          <Pressable
            key={item}
            accessibilityLabel={GRATITUDE_TAB_LABELS[item]}
            accessibilityRole="tab"
            accessibilityState={{ selected: tab === item }}
            onPress={() => setTab(item)}
            style={[styles.tab, tab === item ? styles.activeTab : null]}
          >
            <Text style={[styles.tabText, tab === item ? styles.activeTabText : null]}>{GRATITUDE_TAB_LABELS[item]}</Text>
          </Pressable>
        ))}
      </View>

      {tab === "today" ? (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{UI_TEXT.gratitude.todayTitle}</Text>
          <View style={styles.formCard}>
            {items.map((item, index) => (
              <TextInput
                key={index}
                accessibilityLabel={UI_TEXT.gratitude.itemPlaceholder}
                onChangeText={(value) => updateItem(index, value)}
                placeholder={UI_TEXT.gratitude.itemPlaceholder}
                placeholderTextColor={Colors.grayMed}
                style={styles.input}
                value={item}
              />
            ))}
            <TextInput
              accessibilityLabel={UI_TEXT.gratitude.notePlaceholder}
              multiline
              onChangeText={setNote}
              placeholder={UI_TEXT.gratitude.notePlaceholder}
              placeholderTextColor={Colors.grayMed}
              style={styles.note}
              textAlignVertical="top"
              value={note}
            />
            <Button accessibilityLabel={UI_TEXT.gratitude.saveEntry} onPress={saveEntry}>
              {UI_TEXT.gratitude.saveEntry}
            </Button>
          </View>
          <View style={styles.onThisDay}>
            <Card tone="teal">
              <Text style={styles.cardTitle}>{UI_TEXT.gratitude.onThisDay}</Text>
              <Text style={styles.cardText}>{onThisDayEntry ? onThisDayEntry.items.join(", ") : UI_TEXT.common.empty}</Text>
            </Card>
          </View>
        </View>
      ) : null}

      {tab === "library" ? (
        <View style={styles.section}>
          <TextInput
            accessibilityLabel={UI_TEXT.gratitude.searchPlaceholder}
            onChangeText={setSearchQuery}
            placeholder={UI_TEXT.gratitude.searchPlaceholder}
            placeholderTextColor={Colors.grayMed}
            style={styles.search}
            value={searchQuery}
          />
          {searchedEntries.length === 0 ? <Text style={styles.empty}>{UI_TEXT.common.empty}</Text> : null}
          {searchedEntries.map((entry) => (
            <GratitudeEntryRow key={entry.id} entry={entry} />
          ))}
        </View>
      ) : null}

      {tab === "reframe" ? (
        <View style={styles.section}>
          <TextInput
            accessibilityLabel={UI_TEXT.gratitude.thoughtPlaceholder}
            multiline
            onChangeText={setThought}
            placeholder={UI_TEXT.gratitude.thoughtPlaceholder}
            placeholderTextColor={Colors.grayMed}
            style={styles.note}
            textAlignVertical="top"
            value={thought}
          />
          <View style={styles.reframeCard}>
            <Card tone="warm">
              <Text style={styles.cardTitle}>{UI_TEXT.gratitude.neutralFrame}</Text>
              <Text style={styles.cardText}>{reframe.neutral}</Text>
            </Card>
          </View>
          <View style={styles.reframeCard}>
            <Card tone="teal">
              <Text style={styles.cardTitle}>{UI_TEXT.gratitude.positiveFrame}</Text>
              <Text style={styles.cardText}>{reframe.positive}</Text>
            </Card>
          </View>
        </View>
      ) : null}
    </Page>
  );
}

const styles = StyleSheet.create({
  activeTab: {
    backgroundColor: Colors.teal,
  },
  activeTabText: {
    color: Colors.white,
  },
  cardText: {
    color: Colors.grayMed,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
  },
  cardTitle: {
    color: Colors.ink,
    fontSize: 18,
    fontWeight: "900",
  },
  empty: {
    color: Colors.grayMed,
    marginTop: 12,
  },
  formCard: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    gap: 14,
    padding: 22,
    shadowColor: Colors.navy,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.12,
    shadowRadius: 30,
  },
  input: {
    backgroundColor: Colors.grayLight,
    borderRadius: 8,
    color: Colors.grayDark,
    minHeight: 48,
    paddingHorizontal: 16,
  },
  note: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    color: Colors.grayDark,
    minHeight: 116,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  onThisDay: {
    marginTop: 22,
  },
  reframeCard: {
    marginTop: 16,
  },
  search: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    color: Colors.grayDark,
    marginBottom: 16,
    minHeight: 48,
    paddingHorizontal: 16,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    color: Colors.ink,
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 12,
  },
  tab: {
    alignItems: "center",
    backgroundColor: Colors.white,
    borderRadius: 8,
    flex: 1,
    justifyContent: "center",
    minHeight: 46,
  },
  tabs: {
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
  },
  tabText: {
    color: Colors.ink,
    fontWeight: "800",
  },
});
