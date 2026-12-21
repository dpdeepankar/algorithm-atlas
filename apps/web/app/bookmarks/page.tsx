import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { BookmarksList } from "@/components/bookmarks-list";
import { dsaRegistry } from "@/lib/curriculum";

export const metadata: Metadata = { title: "Saved lessons", description: "Your bookmarked Algorithm Atlas lessons." };

export default function BookmarksPage() {
  const lessons = dsaRegistry.lessons.filter((lesson) => lesson.status === "published").map((lesson) => {
    const parent = dsaRegistry.getModule(lesson.moduleId);
    return { id: lesson.id, title: lesson.title, summary: lesson.summary, href: parent ? `/learn/dsa/${parent.slug}/${lesson.slug}` : "/courses/dsa" };
  });
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="container bookmarks-page">
        <Link href="/courses/dsa" className="course-back-link"><ArrowLeft size={14} /> DSA curriculum</Link>
        <header className="bookmarks-header"><p className="eyebrow">Your library</p><h1>Saved lessons</h1><p>Keep important explanations and concepts within reach.</p></header>
        <BookmarksList lessons={lessons} />
      </main>
    </>
  );
}
