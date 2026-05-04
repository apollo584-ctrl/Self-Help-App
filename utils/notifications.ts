import * as Notifications from "expo-notifications";

import { PUSH_NOTIFICATIONS } from "@/constants/content";
import type { RoutineCompletion, RoutineType } from "@/types";
import { toISODate } from "@/utils/date";

interface ScheduleRoutineNotificationOptions {
  type: RoutineType;
  time: string;
  completions: RoutineCompletion[];
}

/** Requests local notification permissions during onboarding. */
export async function requestNotificationPermissions(): Promise<boolean> {
  try {
    const response = await Notifications.requestPermissionsAsync();
    return response.granted;
  } catch {
    return false;
  }
}

/** Schedules a recurring local routine reminder when the routine has not already been completed today. */
export async function scheduleRoutineNotification(options: ScheduleRoutineNotificationOptions): Promise<string | null> {
  try {
    const completedToday = options.completions.some(
      (completion) => completion.routineType === options.type && completion.completedDate === toISODate(),
    );

    if (completedToday) {
      return null;
    }

    const [hourText, minuteText] = options.time.split(":");
    const hour = Number(hourText);
    const minute = Number(minuteText);
    const template = PUSH_NOTIFICATIONS.find((notification) => notification.type === options.type);

    if (!template || Number.isNaN(hour) || Number.isNaN(minute)) {
      return null;
    }

    return await Notifications.scheduleNotificationAsync({
      content: {
        title: template.title,
        body: template.body,
      },
      trigger: {
        hour,
        minute,
        repeats: true,
      },
    });
  } catch {
    return null;
  }
}
