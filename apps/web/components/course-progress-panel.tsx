"use client";
import Link from "next/link";
import { Bookmark, CheckCircle2 } from "lucide-react";
import { calculateCourseProgress, type PublishedLesson } from "@/lib/learning-progress";
import { useLearningProgress } from "@/components/learning-progress-provider";

export function CourseProgressPanel({ lessons }: { lessons: PublishedLesson[] }) {
  const { progress, hydrated } = useLearningProgress();
  const summary = calculateCourseProgress(lessons, progress);
  const savedCount = lessons.filter((lesson) => progress.bookmarkedLessonIds.includes(lesson.id)).length;
  const percentage = hydrated ? summary.percentage : 0;
  return (
    <section className="course-progress-panel surface-card" aria-labelledby="course-progress-title">
      <div className="course-progress-heading">
        <div><p className="eyebrow">Your learning</p><h2 id="course-progress-title">Course progress</h2></div>
        <span className="course-progress-percent">{percentage}%</span>
      </div>
      <div className="progress-track" role="progressbar" aria-label="Published lessons completed" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentage}>
        <span style={{ width: `${percentage}%` }} />
      </div>
      <div className="course-progress-footer">
        <span><CheckCircle2 size={14} /> {hydrated ? summary.completedCount : 0} of {summary.totalCount} lessons completed</span>
        <Link href="/bookmarks"><Bookmark size={14} /> {hydrated ? savedCount : 0} saved lessons</Link>
      </div>
      <p className="course-progress-note">Progress is saved in this browser. Completion is your own check-off, not demonstrated proficiency.</p>
    </section>
  );
}
