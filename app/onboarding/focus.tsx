import { router } from "expo-router";
import { Heart, ListChecks, Smile, Wind } from "lucide-react-native";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Colors } from "@/constants/colors";
import { UI_TEXT } from "@/constants/content";

/** Renders the onboarding focus selection step. */
export default function FocusScreen(): JSX.Element {
  const [selectedFocus, setSelectedFocus] = useState<string>(UI_TEXT.onboarding.focusOptions[0]);
  const { width } = useWindowDimensions();
  const isNarrow = width < 520;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.screenContent}>
      <View style={[styles.panel, isNarrow ? styles.panelNarrow : null]}>
        <Text style={styles.kicker}>{UI_TEXT.appName}</Text>
        <Text style={[styles.title, isNarrow ? styles.titleNarrow : null]}>{UI_TEXT.onboarding.focusTitle}</Text>
        <Text style={[styles.body, isNarrow ? styles.bodyNarrow : null]}>{UI_TEXT.home.heroBody}</Text>
      </View>
      <View style={styles.options}>
        {UI_TEXT.onboarding.focusOptions.map((option) => (
          <Pressable
            key={option}
            accessibilityLabel={option}
            accessibilityRole="radio"
            accessibilityState={{ checked: selectedFocus === option }}
            onPress={() => setSelectedFocus(option)}
            style={[styles.option, selectedFocus === option ? styles.selectedOption : styles.unselectedOption]}
          >
            <FocusIcon option={option} selected={selectedFocus === option} />
            <Text style={[styles.optionText, selectedFocus === option ? styles.selectedOptionText : null]}>{option}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.action}>
        <Button accessibilityLabel={UI_TEXT.common.continue} onPress={() => router.push("/onboarding/routine-setup")}>
          {UI_TEXT.common.continue}
        </Button>
      </View>
    </ScrollView>
  );
}

interface FocusIconProps {
  option: string;
  selected: boolean;
}

function FocusIcon({ option, selected }: FocusIconProps): JSX.Element {
  const color = selected ? Colors.white : Colors.teal;
  const iconProps = { color, size: 24 };

  if (option === UI_TEXT.onboarding.focusOptions[1]) {
    return <Heart {...iconProps} />;
  }

  if (option === UI_TEXT.onboarding.focusOptions[2]) {
    return <Wind {...iconProps} />;
  }

  if (option === UI_TEXT.onboarding.focusOptions[3]) {
    return <ListChecks {...iconProps} />;
  }

  return <Smile {...iconProps} />;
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
    maxWidth: 680,
  },
  bodyNarrow: {
    fontSize: 16,
    lineHeight: 25,
  },
  kicker: {
    color: Colors.warm,
    fontSize: 13,
    fontWeight: "900",
    textTransform: "uppercase",
  },
  option: {
    alignItems: "center",
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    gap: 14,
    minHeight: 76,
    paddingHorizontal: 22,
    paddingVertical: 18,
    shadowColor: Colors.navy,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
  },
  options: {
    alignSelf: "center",
    gap: 14,
    marginTop: 24,
    maxWidth: 720,
    width: "100%",
  },
  optionText: {
    color: Colors.ink,
    fontSize: 18,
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
  selectedOption: {
    backgroundColor: Colors.teal,
    borderColor: Colors.teal,
  },
  selectedOptionText: {
    color: Colors.white,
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
  unselectedOption: {
    backgroundColor: Colors.white,
    borderColor: Colors.white,
  },
});
