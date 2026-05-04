import { Tabs } from "expo-router";
import { Heart, Home, ListChecks, Smile, User, Wind } from "lucide-react-native";

import { Colors } from "@/constants/colors";
import { UI_TEXT } from "@/constants/content";

/** Defines Bloom's main tab navigation. */
export default function TabLayout(): JSX.Element {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.teal,
        tabBarInactiveTintColor: Colors.grayMed,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: UI_TEXT.tabs.home,
          tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="mood"
        options={{
          title: UI_TEXT.tabs.mood,
          tabBarIcon: ({ color, size }) => <Smile color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="breathe"
        options={{
          title: UI_TEXT.tabs.breathe,
          tabBarIcon: ({ color, size }) => <Wind color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="routine"
        options={{
          title: UI_TEXT.tabs.routine,
          tabBarIcon: ({ color, size }) => <ListChecks color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="gratitude"
        options={{
          title: UI_TEXT.tabs.gratitude,
          tabBarIcon: ({ color, size }) => <Heart color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          href: null,
          title: UI_TEXT.profile.title,
          tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
