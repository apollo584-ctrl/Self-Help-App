# AGENTS.md — Bloom App

> This file is the single source of truth for all AI coding agents (Codex, etc.) working on this project.
> Read it fully before writing any code. Follow every instruction here unless explicitly told otherwise by the project owner.

---

## 1. Project Overview

**App Name:** Bloom
**Tagline:** "Grow through what you go through."
**Type:** Mental wellness & mindfulness companion
**Platforms:** iOS, Android, Web (single codebase via Expo)

Bloom is a daily wellness app built around four pillars:
1. **Mood Tracking & Journaling** — daily emotional check-ins with trend charts and guided prompts
2. **Breathing & Anxiety Relief** — guided breathing exercises for in-the-moment stress relief
3. **Morning & Evening Routines** — customizable daily rituals for starting and ending the day with intention
4. **Gratitude & Positive Mindset** — daily gratitude practice with a searchable personal library

The MVP focuses on Pillars 1 and 4 (Mood + Gratitude). Pillars 2 and 3 follow in v1.1 and v1.2.

---

## Context Management

- When a work phase finishes, update the project handoff docs before starting the next phase.
- If the conversation is getting long or likely above roughly 80% of useful context, pause and create a compact checkpoint summary before continuing.
- The checkpoint should include current phase, files changed, tests run, app/model state if relevant, open risks, and the exact next step.
- Prefer saving the checkpoint to project docs so "pick up where we left off" works in a fresh session.

---

## Phase-Based Project Structure

- For larger projects, risky projects, or projects with multiple moving parts, organize the work into named phases.
- Each phase should have a plain-English goal, what is in scope, what is intentionally out of scope, success checks, and the next decision point.
- Do not mix major phases casually. Finish, test, and checkpoint the current phase before moving to the next one.
- Use phase labels in updates and handoff docs so progress is easy to resume later.

---

## 2. Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native + Expo (SDK 51+) |
| Language | TypeScript (strict mode) |
| Navigation | Expo Router (file-based routing) |
| State Management | Zustand |
| Local Storage | AsyncStorage + MMKV for performance-critical data |
| Database (local) | expo-sqlite via Drizzle ORM |
| Styling | NativeWind (Tailwind for React Native) |
| Animations | React Native Reanimated v3 |
| Charts | Victory Native XL |
| Notifications | Expo Notifications |
| Web Support | Expo for Web (React DOM renderer) |
| Icons | Lucide React Native |
| Testing | Jest + React Native Testing Library |

**Do not introduce new dependencies without checking this list first.**
If a library is needed that isn't listed, add it to a `TODO_DEPS.md` file with a justification — do not install it automatically.

---

## 3. Project Structure

```
bloom/
├── app/                        # Expo Router screens (file-based)
│   ├── (tabs)/                 # Main tab navigation
│   │   ├── index.tsx           # Home screen
│   │   ├── mood.tsx            # Mood tracking screen
│   │   ├── breathe.tsx         # Breathing exercises screen
│   │   ├── routine.tsx         # Daily routines screen
│   │   ├── gratitude.tsx       # Gratitude journal screen
│   │   └── profile.tsx         # Profile & settings screen
│   ├── onboarding/             # Onboarding flow
│   │   ├── welcome.tsx
│   │   ├── focus.tsx
│   │   ├── routine-setup.tsx
│   │   └── first-checkin.tsx
│   ├── breathing/              # Breathing exercise detail screens
│   │   └── [exerciseId].tsx
│   └── _layout.tsx             # Root layout
├── components/
│   ├── ui/                     # Generic reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── EmojiScale.tsx
│   │   └── ProgressRing.tsx
│   ├── mood/                   # Mood-specific components
│   ├── gratitude/              # Gratitude-specific components
│   ├── breathing/              # Breathing-specific components
│   └── routine/                # Routine-specific components
├── store/                      # Zustand stores
│   ├── moodStore.ts
│   ├── gratitudeStore.ts
│   ├── routineStore.ts
│   └── userStore.ts
├── db/                         # Database schema and queries
│   ├── schema.ts               # Drizzle schema definitions
│   ├── migrations/
│   └── queries/
├── hooks/                      # Custom React hooks
├── constants/
│   ├── colors.ts               # Color palette (see Section 6)
│   ├── content.ts              # All in-app copy (prompts, affirmations, etc.)
│   └── exercises.ts            # Breathing exercise definitions
├── utils/
│   ├── date.ts
│   ├── storage.ts
│   └── notifications.ts
├── types/                      # Shared TypeScript interfaces
│   └── index.ts
└── assets/
    ├── fonts/
    └── images/
```

---

## 4. Data Models

Define all types in `types/index.ts`. Use these exact interfaces — do not rename fields.

```typescript
// Mood entry
export interface MoodEntry {
  id: string;               // UUID
  timestamp: number;        // Unix ms
  score: 1 | 2 | 3 | 4 | 5; // 1=very low, 5=very high
  emoji: string;            // e.g. "😔" "😐" "🙂" "😊" "😄"
  note: string | null;      // Optional free-text journal note
  promptId: string | null;  // Which journal prompt was shown, if any
}

// Gratitude entry
export interface GratitudeEntry {
  id: string;
  timestamp: number;
  items: string[];          // Array of 1–3 gratitude items
  note: string | null;      // Optional expansion note
}

// Routine step
export interface RoutineStep {
  id: string;
  label: string;
  duration: number | null;  // seconds, null = no timer
  type: 'breathing' | 'gratitude' | 'journal' | 'intention' | 'custom';
  completed: boolean;
}

// Daily routine
export interface Routine {
  id: string;
  type: 'morning' | 'evening';
  steps: RoutineStep[];
  streakCount: number;
  lastCompletedDate: string | null; // ISO date string YYYY-MM-DD
}

// User profile
export interface UserProfile {
  name: string;
  createdAt: number;
  onboardingComplete: boolean;
  preferredMorningTime: string | null;  // "HH:MM" 24h
  preferredEveningTime: string | null;  // "HH:MM" 24h
  isPremium: boolean;
}

// Journal prompt
export interface JournalPrompt {
  id: string;
  text: string;
  theme: 'emotional-awareness' | 'gratitude' | 'stress' | 'growth' | 'rest';
}

// Breathing exercise
export interface BreathingExercise {
  id: string;
  name: string;
  description: string;
  bestFor: string;
  phases: BreathingPhase[];
  totalCycles: number;
}

export interface BreathingPhase {
  label: string;             // "INHALE" | "HOLD" | "EXHALE"
  durationSeconds: number;
  cueText: string;
}
```

---

## 5. Database Schema (Drizzle + SQLite)

Define in `db/schema.ts`:

```typescript
import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core';

export const moodEntries = sqliteTable('mood_entries', {
  id: text('id').primaryKey(),
  timestamp: integer('timestamp').notNull(),
  score: integer('score').notNull(),
  emoji: text('emoji').notNull(),
  note: text('note'),
  promptId: text('prompt_id'),
});

export const gratitudeEntries = sqliteTable('gratitude_entries', {
  id: text('id').primaryKey(),
  timestamp: integer('timestamp').notNull(),
  items: text('items').notNull(), // JSON array stored as string
  note: text('note'),
});

export const routineCompletions = sqliteTable('routine_completions', {
  id: text('id').primaryKey(),
  routineType: text('routine_type').notNull(), // 'morning' | 'evening'
  completedDate: text('completed_date').notNull(), // YYYY-MM-DD
  timestamp: integer('timestamp').notNull(),
});
```

---

## 6. Design System & Colors

All colors must be imported from `constants/colors.ts`. Never hardcode hex values in components.

```typescript
// constants/colors.ts
export const Colors = {
  teal:         '#2A9D8F',   // Primary brand color
  tealLight:    '#D4F1EE',   // Teal backgrounds / cards
  purple:       '#6B4FA0',   // Evening / reflection theme
  purpleLight:  '#EDE7F6',
  warm:         '#F4A261',   // Stress / breathing / alerts
  warmLight:    '#FFF3E0',
  navy:         '#264653',   // Weekly / deep content
  navyLight:    '#D0E4EE',
  grayDark:     '#2D2D2D',   // Primary text
  grayMed:      '#555555',   // Secondary text
  grayLight:    '#F5F5F5',   // Card backgrounds
  white:        '#FFFFFF',
  black:        '#000000',
};
```

---

## 7. Navigation Structure

Using **Expo Router** with a bottom tab bar.

```
/ (root)
  → /onboarding/welcome       (only shown if onboardingComplete === false)
  → /onboarding/focus
  → /onboarding/routine-setup
  → /onboarding/first-checkin
  → /(tabs)/                  (main app, shown after onboarding)
      → index                 Home
      → mood                  Mood
      → breathe               Breathe
      → routine               Routine
      → gratitude             Gratitude
      → profile               Profile
```

The tab bar should show: Home, Mood, Breathe, Routine, Gratitude. Profile is accessible via an icon in the Home screen header, not a tab.

---

## 8. Screen Specifications

### Home Screen (`app/(tabs)/index.tsx`)
- Greeting: "Good morning, [name]" or "Good evening, [name]" based on time of day
- Daily Card: Shows today's routine (morning or evening based on time), completion status
- Mood quick-add: Large emoji scale tap to log mood without navigating
- Breathing button: Floating action button bottom-right, navigates to `/breathe`
- Gratitude quick-add: One-line text input, tap to add
- Streak badge: Current routine streak in top-right of the daily card
- Encouragement message: Rotates from the affirmations list in `constants/content.ts`

### Mood Screen (`app/(tabs)/mood.tsx`)
- Header: "How are you feeling?"
- Emoji scale: 5 emoji options (😔 😟 😐 🙂 😄) with labels Very Low → Very High
- Optional note: Expandable text input below scale
- Journal prompt: Show one rotating prompt from `constants/content.ts`, dismiss-able
- Chart toggle: 7 days / 30 days / 90 days — use Victory Native XL
- Entry list: Scrollable past entries with timestamp, emoji, and truncated note

### Breathe Screen (`app/(tabs)/breathe.tsx`)
- Grid of 4 exercise cards: 4-7-8, Box Breathing, 5-4-3-2-1 Grounding, 60-Second Reset
- Each card: name, icon, "Best for:" tag, duration label
- Tapping a card navigates to `/breathing/[exerciseId]`

### Breathing Exercise Screen (`app/breathing/[exerciseId].tsx`)
- Animated circle that expands/contracts with each phase (Reanimated v3)
- Phase label: "INHALE" / "HOLD" / "EXHALE" centered in circle
- Countdown: seconds remaining in current phase
- Cycle counter: "Cycle 2 of 4"
- Intro text shown before starting, closing text shown at end
- Back button: exits without saving (no data persisted for breathing sessions)

### Routine Screen (`app/(tabs)/routine.tsx`)
- Two sections: Morning Routine / Evening Routine
- Each section: list of steps with checkbox, label, and optional timer
- "Complete Routine" button: marks full routine done, updates streak
- Edit mode: reorder steps (drag handle), add/remove steps
- Streak display: "🔥 12-day streak"

### Gratitude Screen (`app/(tabs)/gratitude.tsx`)
- Today's entry: 3 text inputs (1–3 items), save button
- "On This Day" card: surfaces a past entry from same date in prior years (if available)
- Library tab: chronological list of all past entries, searchable
- Reframe tool: tab with negative thought input → neutral → positive reframe (25 static reframes)

### Profile Screen (`app/(tabs)/profile.tsx`)
- User name (editable)
- Streak stats: current streak, longest streak, total check-ins
- Notification settings: morning/evening time pickers, toggle on/off
- Premium upgrade section (placeholder for v1.0 — UI only, no payment logic)
- Export data: JSON export of all mood + gratitude entries
- Privacy note: "All your data lives on your device."

---

## 9. Content: All In-App Copy

**All text content lives in `constants/content.ts`.** Never hardcode user-facing strings directly in components. This makes it easy to update copy without touching component code.

The content file must export:
- `JOURNAL_PROMPTS: JournalPrompt[]` — 30 prompts across 5 themes
- `AFFIRMATIONS: string[]` — 50 affirmations
- `BREATHING_EXERCISES: BreathingExercise[]` — 4 exercises with phases and scripts
- `THOUGHT_REFRAMES: { negative: string; neutral: string; positive: string }[]` — 25 reframes
- `PUSH_NOTIFICATIONS: { title: string; body: string; type: 'morning' | 'evening' | 'reengagement' }[]` — 7 templates
- `ROUTINE_DEFAULTS: { morning: RoutineStep[]; evening: RoutineStep[] }` — default step sets

Refer to `Bloom_Content_Bank.docx` for the full text of all content. Populate `constants/content.ts` from that document.

---

## 10. State Management (Zustand)

Each store lives in `store/`. Keep stores small and focused. Do not put UI state (modal open/closed, loading indicators) in Zustand — use local `useState` for that.

```typescript
// Example: store/moodStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface MoodStore {
  entries: MoodEntry[];
  addEntry: (entry: MoodEntry) => void;
  deleteEntry: (id: string) => void;
  getEntriesForRange: (startMs: number, endMs: number) => MoodEntry[];
}
```

Use the `persist` middleware with `AsyncStorage` for all stores so data survives app restarts.

---

## 11. Coding Standards

### TypeScript
- Strict mode is on (`"strict": true` in `tsconfig.json`)
- No `any` types — use `unknown` and narrow, or define proper interfaces
- All function parameters and return types must be explicitly typed
- Use `interface` for object shapes, `type` for unions and aliases

### Components
- All components are functional components with typed props
- Props interfaces are defined above the component, named `[ComponentName]Props`
- No inline styles — use NativeWind classes or `StyleSheet.create`
- Avoid nesting more than 4 levels deep in JSX — extract sub-components

### File naming
- Screens: `PascalCase.tsx` inside `app/`
- Components: `PascalCase.tsx` inside `components/`
- Stores: `camelCaseStore.ts`
- Hooks: `useHookName.ts`
- Utils: `camelCase.ts`

### Imports
- Use absolute imports via `tsconfig.json` path aliases: `@/components/...`, `@/store/...`, etc.
- Never use relative paths that go more than one level up: no `../../utils`

### Comments
- JSDoc comments on all exported functions and components
- Inline comments for non-obvious logic only — don't narrate obvious code

### Error handling
- All async operations must have try/catch blocks
- Database operations must handle failures gracefully — never crash the app on a DB error
- Show a user-friendly fallback UI, never expose raw error messages

---

## 12. Privacy & Data Rules

These are non-negotiable product commitments that must be reflected in the code:

1. **All user data is local-first.** Mood entries, journal entries, gratitude, and routine data are stored only on-device using SQLite. There is no backend sync in v1.0.
2. **No analytics or tracking SDKs** in the codebase (no Firebase Analytics, no Mixpanel, no Amplitude) unless explicitly instructed. Privacy is a core brand value.
3. **No third-party data sharing.** Do not add any SDK that sends user content off-device without explicit opt-in.
4. **Export must work offline.** The data export feature in Profile must produce a JSON file entirely from local data.
5. **Crash reporting** (if added) must be anonymized with no PII in logs.

---

## 13. Accessibility

- All interactive elements must have `accessibilityLabel` and `accessibilityRole` props
- Color is never the only way to convey information (always pair with text or icon)
- Minimum touch target size: 44×44 points (Apple HIG standard)
- Support `prefers-reduced-motion` — if enabled, skip Reanimated animations and use instant transitions
- All text must meet WCAG AA contrast ratio (4.5:1 minimum)

---

## 14. Notifications

Using `expo-notifications`. Notification logic lives in `utils/notifications.ts`.

- Request permission during onboarding (not on first app launch — wait until routine setup step)
- Schedule recurring local notifications for morning and evening times
- Rotate through the 7 push notification templates from `constants/content.ts`
- Do not send notifications if the user has already completed their routine for that session today
- Re-engagement notification: trigger after 3 consecutive days of no app open

---

## 15. Streak Logic

Streaks are calculated at the time of rendering — do not store a streak counter that can get out of sync. Instead, derive the streak from the `routineCompletions` table:

```typescript
// utils/streak.ts
export function calculateStreak(completions: { completedDate: string }[], type: 'morning' | 'evening'): number {
  // Sort completions descending
  // Starting from today, count consecutive days
  // A broken day resets to 0
  // Return count
}
```

Broken streaks: show a compassionate message ("Streaks reset, but your progress doesn't. Welcome back.") — never guilt language.

---

## 16. Build & Environment

```bash
# Install dependencies
npx expo install

# Run on iOS simulator
npx expo run:ios

# Run on Android emulator
npx expo run:android

# Run in browser (web)
npx expo start --web

# Type check
npx tsc --noEmit

# Run tests
npx jest

# Lint
npx eslint . --ext .ts,.tsx
```

The app must pass TypeScript type checking (`tsc --noEmit`) with zero errors before any commit.

---

## 17. What NOT to Do

- **Do not use `StyleSheet.create` AND NativeWind on the same component** — pick one and be consistent within a file
- **Do not use `expo-av` for breathing animations** — use React Native Reanimated only
- **Do not store sensitive user content (journal text) in Redux DevTools or any logging system**
- **Do not add a splash screen or app icon placeholder** — leave those for the project owner to provide
- **Do not use `any` type** — this will be caught by TypeScript strict mode and must be resolved
- **Do not create files outside the structure defined in Section 3** without a clear reason documented in a comment
- **Do not use `console.log` in production code** — use a proper logging utility or remove before commit
- **Do not implement payment/subscription logic** in v1.0 — the Premium section in Profile is UI-only with a placeholder

---

## 18. MVP Scope (v1.0)

Build only what is listed below. Do not add features not in this list.

**In scope for v1.0:**
- [x] Onboarding flow (4 screens)
- [x] Home screen with daily card, mood quick-add, gratitude quick-add, breathing FAB
- [x] Mood screen with emoji scale, note, chart, entry list
- [x] Breathing screen with 4 exercise cards + animated exercise screen
- [x] Routine screen with morning/evening steps, completion, streak
- [x] Gratitude screen with daily entry, library, "On This Day", reframe tool
- [x] Profile screen with stats, notification settings, data export
- [x] Local data persistence (SQLite)
- [x] Push notifications (local, scheduled)
- [x] Streak calculation

**Out of scope for v1.0 (do not build):**
- Cloud sync / account system
- Social features
- Premium/subscription payment
- AI-generated content or responses
- Apple Health / Google Fit integration
- Apple Watch / Wear OS support

---

*This file was prepared as part of the Bloom App Product Brief (April 2026).*
*Update this file when product decisions change — do not let it go stale.*

---

## 19. Current Continuation Memory

Use this section when the owner says: **"pick up where we left off"**.

### Current Build State

- A working Expo Router + TypeScript skeleton exists in this workspace.
- Separate clickable mobile mockups now exist at `mockups/ios/index.html` and `mockups/android/index.html`. These are self-contained HTML prototypes for reviewing iOS-style and Android-style phone experiences without running Expo or creating native builds.
- Dependencies are installed with `package-lock.json` present.
- Expo Web has been started successfully after removing the hanging NativeWind Metro wrapper. Latest verified working server is running on `http://localhost:8092`.
- Hosted web output is wired and verified. `C:\Program Files\nodejs\npx.cmd expo export -p web` succeeds and produces `dist/index.html`; the exported site preview at `http://localhost:4173` returned HTTP 200.
- The website hosting helper files are present: `README.md`, `public/_redirects`, and `use-cases/04-hosted-web-build/`. The batch helpers now prefer `C:\Program Files\nodejs\node.exe`, `npm.cmd`, and `npx.cmd` when those exist.
- The owner confirmed the cross-page visual refresh looks much better. Continue using the current modern Bloom theme: dark ink hero panels, warm accent CTAs, white cards, teal/warm/purple support tones, and concrete `StyleSheet` styling.
- TypeScript currently passes with:

```powershell
& 'C:\Program Files\nodejs\node.exe' '.\node_modules\typescript\bin\tsc' --noEmit
```

- Jest now has focused utility tests and passes with:

```powershell
& 'C:\Program Files\nodejs\node.exe' '.\node_modules\jest\bin\jest.js' --runInBand
```

- The latest verified Expo Web server log includes `Web Bundled` and direct probes returned HTTP 200 for both `/` and the Expo Router web bundle.
- The mockup file sanity check passed on May 14, 2026: both iOS and Android mockups have valid `<!doctype html>`, five `data-view` screens, navigation controls, button elements, and embedded script. Direct `file://` browser automation was blocked by the in-app browser security policy, so visual inspection should be done by opening the files manually or serving them over a local static server.
- The onboarding screens have been made mobile-safe for LAN phone testing: they now scroll on narrow viewports and reduce oversized hero text so the primary controls remain reachable.
- Hosted web export support is implemented for Netlify-style static hosting. `npm run web:export` creates `dist/`, `public/_redirects` is copied into `dist/_redirects`, and `npm run web:preview` serves the exported build locally at `http://localhost:4173`.
- Netlify GitHub auto-deploy config exists in `netlify.toml`. It runs `npm run web:export`, publishes `dist`, and includes SPA route fallback.
- The Home screen is moving from "website-like dashboard" toward "app-like command center." It now shows today's mood/gratitude/routine status, a next-step CTA, a today activity timeline, and quick-save feedback after mood or gratitude actions.

### Important Environment Notes

- The bundled Codex `node.exe` can fail with `Access is denied`; use `C:\Program Files\nodejs\node.exe`, `C:\Program Files\nodejs\npm.cmd`, and `C:\Program Files\nodejs\npx.cmd` explicitly.
- `npm run typecheck` may fail in this shell because the npm script resolves the wrong Node executable. Run TypeScript through the explicit Node command above.
- The NativeWind Metro wrapper caused Expo Web requests to hang on Windows in this workspace. `metro.config.js` now uses Expo's default Metro config, and screens/components use concrete `StyleSheet` styling so the app paints reliably instead of depending on ignored `className` styles.
- Avoid adding new `className` styling until NativeWind is deliberately reintroduced and verified. New UI work should use `StyleSheet.create` consistently within each edited file.
- `expo-sqlite` is installed, but it is not listed in `app.json` plugins right now because the Expo CLI hit an extensionless import issue under Node 24. Add it back once the SQLite implementation is wired and the runtime is verified.
- `victory-native` is deferred in `TODO_DEPS.md` because its current peer resolution pulled Skia versions that conflict with Expo SDK 51 / React 18.
- Starting or exporting Expo Web inside the sandbox can fail with `spawn EPERM` and blocked Expo worker/startup checks. Run `C:\Program Files\nodejs\npx.cmd expo start --web --host lan --port 8092 --clear` outside the sandbox when doing rendered QA or phone testing. Run `C:\Program Files\nodejs\npx.cmd expo export -p web` outside the sandbox for the hosted website build.
- For phone testing, use the LAN URL printed by Expo, such as `http://192.168.0.224:8092`, and keep the PowerShell/Metro window open. If the app was already open on the phone before a mobile fix, refresh the phone browser tab.
- Expo CLI in this workspace supports `expo export` but not `expo serve`; the hosted preview uses `use-cases/04-hosted-web-build/preview-dist.mjs`, a tiny Node static server with single-page-app fallback behavior.

### Review Findings To Address Next

- Routine daily completion has been fixed by adding dated routine progress state and date-aware selectors/actions. Stale checked steps no longer count as complete on a new day.
- Profile export now writes a real offline JSON export: browser builds trigger a JSON download, native builds write to the app document directory with `expo-file-system`.
- Mood chart is currently a placeholder bar view; replace it with the pinned chart dependency plan after resolving compatible `victory-native` / Skia versions.
- SQLite/Drizzle schema exists, but app data is still stored through Zustand + AsyncStorage. The local-first promise is partially represented but not fully implemented through SQLite yet.
- Gratitude "On This Day" has been updated to require a prior year match.

### Suggested Next Session Order

1. Review the iOS and Android mockups visually with the owner and decide which platform-specific details should move into the real Expo app.
2. Review the live Netlify deploy after the latest GitHub push and confirm the new Home command center behaves correctly on desktop and phone.
3. Wire SQLite/Drizzle persistence behind the mood, gratitude, routine, and profile stores.
4. Revisit chart dependency pinning and replace the placeholder mood chart.
5. Polish responsive spacing and mobile-specific layout after another browser/device pass.
6. Add native-device verification for the JSON export location/share behavior.
