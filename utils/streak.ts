/** Calculates consecutive completion days ending today. */
export function calculateStreak(completions: { completedDate: string }[]): number {
  const completedDates = new Set(completions.map((completion) => completion.completedDate));
  let streak = 0;
  const cursor = new Date();

  while (true) {
    const isoDate = cursor.toLocaleDateString("en-CA");
    if (!completedDates.has(isoDate)) {
      break;
    }

    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

/** Calculates the longest consecutive streak present in a completion list. */
export function calculateLongestStreak(completions: { completedDate: string }[]): number {
  const sortedDates = Array.from(new Set(completions.map((completion) => completion.completedDate))).sort();
  let longest = 0;
  let current = 0;
  let previousTime: number | null = null;

  sortedDates.forEach((date) => {
    const currentTime = new Date(`${date}T00:00:00`).getTime();
    const isConsecutive = previousTime !== null && currentTime - previousTime === 86_400_000;
    current = isConsecutive ? current + 1 : 1;
    longest = Math.max(longest, current);
    previousTime = currentTime;
  });

  return longest;
}
