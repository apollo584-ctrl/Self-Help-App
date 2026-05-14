import { createExportFileName, createLocalExport, type ExportPayload } from "./storage";

const payload: ExportPayload = {
  exportedAt: "2026-05-14T12:34:56.789Z",
  profile: {
    name: "Bloom Tester",
    createdAt: 1_777_200_000_000,
    onboardingComplete: true,
    preferredMorningTime: "08:00",
    preferredEveningTime: "20:00",
    isPremium: false,
  },
  moodEntries: [],
  gratitudeEntries: [],
  routineCompletions: [],
};

describe("local export helpers", () => {
  it("creates valid JSON from local app data", () => {
    const json = createLocalExport(payload);

    expect(JSON.parse(json)).toEqual(payload);
  });

  it("creates a filesystem-safe export filename", () => {
    expect(createExportFileName(payload.exportedAt)).toBe("bloom-export-2026-05-14T12-34-56-789Z.json");
  });
});
