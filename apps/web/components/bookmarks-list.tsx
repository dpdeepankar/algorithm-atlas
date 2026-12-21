"use client";
import Link from "next/link";
import { Bookmark, BookmarkX } from "lucide-react";
import { useLearningProgress } from "@/components/learning-progress-provider";

type BookmarkLesson = { id: string; title: string; summary: string; href: string };

export function BookmarksList({ lessons }: { lessons: BookmarkLesson[] }) {
  const { progress, hydrated, toggleBookmark } = useLearningProgress();
  const saved = lessons.filter((lesson) => progress.bookmarkedLessonIds.includes(lesson.id));
  if (!hydrated) return <p className="muted">Loading saved lessons…</p>;
  if (saved.length === 0) return (
    <div className="bookmarks-empty surface-card">
      <BookmarkX size={24} /><h2>No saved lessons yet</h2>
      <p>Use “Save lesson” while reading to keep useful material close.</p>
      <Link href="/courses/dsa">Explore the DSA curriculum</Link>
    </div>
  );
  return <div className="bookmarks-list">{saved.map((lesson) => (
    <article className="bookmark-card surface-card" key={lesson.id}>
      <div><h2><Link href={lesson.href}>{lesson.title}</Link></h2><p>{lesson.summary}</p></div>
      <button type="button" className="learning-action" onClick={() => toggleBookmark(lesson.id)}><Bookmark size={15} /> Remove</button>
    </article>
  ))}</div>;
}
