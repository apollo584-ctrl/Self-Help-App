import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const moodEntries = sqliteTable("mood_entries", {
  id: text("id").primaryKey(),
  timestamp: integer("timestamp").notNull(),
  score: integer("score").notNull(),
  emoji: text("emoji").notNull(),
  note: text("note"),
  promptId: text("prompt_id"),
});

export const gratitudeEntries = sqliteTable("gratitude_entries", {
  id: text("id").primaryKey(),
  timestamp: integer("timestamp").notNull(),
  items: text("items").notNull(),
  note: text("note"),
});

export const routineCompletions = sqliteTable("routine_completions", {
  id: text("id").primaryKey(),
  routineType: text("routine_type").notNull(),
  completedDate: text("completed_date").notNull(),
  timestamp: integer("timestamp").notNull(),
});
