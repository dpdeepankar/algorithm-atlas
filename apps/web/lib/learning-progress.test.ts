import { describe, expect, it } from "vitest";
import { EMPTY_LEARNING_PROGRESS, calculateCourseProgress, parseLearningProgress, parseStoredLearningProgress, toggleLessonBookmark, toggleLessonCompleted } from "./learning-progress";

describe("learning progress model", () => {
  it("toggles completion independently", () => {
    const completed = toggleLessonCompleted(EMPTY_LEARNING_PROGRESS, "lesson-a");
    expect(completed.completedLessonIds).toEqual(["lesson-a"]);
    expect(completed.bookmarkedLessonIds).toEqual([]);
    expect(toggleLessonCompleted(completed, "lesson-a")).toEqual(EMPTY_LEARNING_PROGRESS);
  });
  it("toggles bookmarks independently from completion", () => {
    const saved = toggleLessonBookmark(EMPTY_LEARNING_PROGRESS, "lesson-a");
    expect(saved.bookmarkedLessonIds).toEqual(["lesson-a"]);
    expect(saved.completedLessonIds).toEqual([]);
  });
  it("normalizes duplicate IDs and rejects malformed or unknown schema versions", () => {
    expect(parseLearningProgress({ schemaVersion: 1, completedLessonIds: ["a", "a"], bookmarkedLessonIds: [] }).completedLessonIds).toEqual(["a"]);
    expect(parseLearningProgress({ schemaVersion: 99, completedLessonIds: [], bookmarkedLessonIds: [] })).toEqual(EMPTY_LEARNING_PROGRESS);
    expect(parseLearningProgress({ schemaVersion: 1, completedLessonIds: "a", bookmarkedLessonIds: [] })).toEqual(EMPTY_LEARNING_PROGRESS);
  });
  it("migrates legacy lesson completion and bookmarks to canonical DSA IDs", () => {
    const migrated = parseLearningProgress({
      schemaVersion: 1,
      completedLessonIds: ["ignou-mcs208-u03-skip-lists", "dsa-lesson-arrays"],
      bookmarkedLessonIds: ["ignou-mcs208-u12-file-concepts"],
    });
    expect(migrated.completedLessonIds).toEqual(["dsa-lesson-skip-lists", "dsa-lesson-arrays"]);
    expect(migrated.bookmarkedLessonIds).toEqual(["dsa-lesson-file-concepts"]);
  });
  it("safely handles invalid persisted JSON", () => {
    expect(parseStoredLearningProgress("{broken")).toEqual(EMPTY_LEARNING_PROGRESS);
    expect(parseStoredLearningProgress(null)).toEqual(EMPTY_LEARNING_PROGRESS);
  });
  it("calculates completion against published lesson IDs only", () => {
    expect(calculateCourseProgress([{ id: "a" }, { id: "b" }, { id: "c" }], { ...EMPTY_LEARNING_PROGRESS, completedLessonIds: ["a", "unknown"] }))
      .toEqual({ completedCount: 1, totalCount: 3, percentage: 33 });
  });
  it("returns zero percent for an empty course", () => {
    expect(calculateCourseProgress([], EMPTY_LEARNING_PROGRESS)).toEqual({ completedCount: 0, totalCount: 0, percentage: 0 });
  });
});
