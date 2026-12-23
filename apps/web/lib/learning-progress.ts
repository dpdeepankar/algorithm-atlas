import legacyLessonIdMap from "../../../content/courses/dsa/legacy-lesson-id-map.json";

export const LEARNING_PROGRESS_SCHEMA_VERSION = 1 as const;
export type LearningProgress = { schemaVersion: typeof LEARNING_PROGRESS_SCHEMA_VERSION; completedLessonIds: string[]; bookmarkedLessonIds: string[] };
export type PublishedLesson = { id: string };
export type CourseProgress = { completedCount: number; totalCount: number; percentage: number };
export const EMPTY_LEARNING_PROGRESS: LearningProgress = { schemaVersion: 1, completedLessonIds: [], bookmarkedLessonIds: [] };

function canonicalizeLessonIds(ids: string[]): string[] {
  const aliases = legacyLessonIdMap as Record<string, string>;
  return [...new Set(ids.map((id) => aliases[id] ?? id))];
}

function uniqueStrings(value: unknown): string[] | null {
  if (!Array.isArray(value) || !value.every((item) => typeof item === "string" && item.length > 0)) return null;
  return [...new Set(value)];
}

export function parseLearningProgress(value: unknown): LearningProgress {
  if (typeof value !== "object" || value === null) return EMPTY_LEARNING_PROGRESS;
  const candidate = value as Record<string, unknown>;
  if (candidate.schemaVersion !== LEARNING_PROGRESS_SCHEMA_VERSION) return EMPTY_LEARNING_PROGRESS;
  const completedLessonIds = uniqueStrings(candidate.completedLessonIds);
  const bookmarkedLessonIds = uniqueStrings(candidate.bookmarkedLessonIds);
  if (!completedLessonIds || !bookmarkedLessonIds) return EMPTY_LEARNING_PROGRESS;
  return { schemaVersion: 1, completedLessonIds: canonicalizeLessonIds(completedLessonIds), bookmarkedLessonIds: canonicalizeLessonIds(bookmarkedLessonIds) };
}

export function toggleId(ids: string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
}
export function toggleLessonCompleted(progress: LearningProgress, lessonId: string): LearningProgress {
  return { ...progress, completedLessonIds: toggleId(progress.completedLessonIds, lessonId) };
}
export function toggleLessonBookmark(progress: LearningProgress, lessonId: string): LearningProgress {
  return { ...progress, bookmarkedLessonIds: toggleId(progress.bookmarkedLessonIds, lessonId) };
}
export function calculateCourseProgress(publishedLessons: PublishedLesson[], progress: LearningProgress): CourseProgress {
  const completed = new Set(progress.completedLessonIds);
  const completedCount = publishedLessons.filter((lesson) => completed.has(lesson.id)).length;
  const totalCount = publishedLessons.length;
  return { completedCount, totalCount, percentage: totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100) };
}
export function parseStoredLearningProgress(raw: string | null): LearningProgress {
  if (!raw) return EMPTY_LEARNING_PROGRESS;
  try { return parseLearningProgress(JSON.parse(raw) as unknown); }
  catch { return EMPTY_LEARNING_PROGRESS; }
}
