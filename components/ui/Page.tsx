import type { ReactNode } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/colors";

interface PageProps {
  children: ReactNode;
}

/** Renders a centered web-friendly page surface. */
export function Page({ children }: PageProps): JSX.Element {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.pageContent}>
      <View style={styles.container}>{children}</View>
    </ScrollView>
  );
}

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  body?: string;
}

/** Renders a consistent screen heading with modern website spacing. */
export function PageHeader({ eyebrow, title, body }: PageHeaderProps): JSX.Element {
  return (
    <View style={styles.header}>
      {eyebrow ? <TextLabel>{eyebrow}</TextLabel> : null}
      <View style={styles.headerTextBlock}>
        <TitleText>{title}</TitleText>
        {body ? <BodyText>{body}</BodyText> : null}
      </View>
    </View>
  );
}

interface TextProps {
  children: ReactNode;
}

function TextLabel({ children }: TextProps): JSX.Element {
  return <Text style={styles.eyebrow}>{children}</Text>;
}

function TitleText({ children }: TextProps): JSX.Element {
  return <Text style={styles.title}>{children}</Text>;
}

function BodyText({ children }: TextProps): JSX.Element {
  return <Text style={styles.body}>{children}</Text>;
}

const styles = StyleSheet.create({
  body: {
    color: Colors.navyLight,
    fontSize: 18,
    lineHeight: 28,
    marginTop: 16,
  },
  container: {
    alignSelf: "center",
    maxWidth: 1180,
    width: "100%",
  },
  eyebrow: {
    color: Colors.warm,
    fontSize: 13,
    fontWeight: "900",
    marginBottom: 12,
    textTransform: "uppercase",
  },
  header: {
    backgroundColor: Colors.ink,
    borderRadius: 8,
    marginBottom: 24,
    paddingHorizontal: 36,
    paddingVertical: 42,
    shadowColor: Colors.navy,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.16,
    shadowRadius: 34,
  },
  headerTextBlock: {
    maxWidth: 760,
  },
  page: {
    backgroundColor: Colors.mist,
    flex: 1,
  },
  pageContent: {
    paddingBottom: 48,
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  title: {
    color: Colors.white,
    fontSize: 48,
    fontWeight: "900",
    lineHeight: 54,
  },
});
