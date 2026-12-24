"use client";
import { Bookmark, BookmarkCheck, CheckCircle2, Circle } from "lucide-react";
import { useLearningProgress } from "@/components/learning-progress-provider";

export function LessonLearningActions({ lessonId }: { lessonId: string }) {
  const { progress, hydrated, toggleCompleted, toggleBookmark } = useLearningProgress();
  const completed = progress.completedLessonIds.includes(lessonId);
  const bookmarked = progress.bookmarkedLessonIds.includes(lessonId);
  return (
    <div className="lesson-learning-actions" aria-label="Lesson actions">
      <button type="button" className={`learning-action ${completed ? "is-active" : ""}`} aria-label={completed ? "Mark lesson as incomplete" : "Mark lesson as complete"} aria-pressed={completed} disabled={!hydrated} onClick={() => toggleCompleted(lessonId)}>
        {completed ? <CheckCircle2 size={15} /> : <Circle size={15} />}{completed ? "Completed" : "Mark as complete"}
      </button>
      <button type="button" className={`learning-action ${bookmarked ? "is-active" : ""}`} aria-label={bookmarked ? "Remove saved lesson" : "Save lesson"} aria-pressed={bookmarked} disabled={!hydrated} onClick={() => toggleBookmark(lessonId)}>
        {bookmarked ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}{bookmarked ? "Saved" : "Save lesson"}
      </button>
    </div>
  );
}
