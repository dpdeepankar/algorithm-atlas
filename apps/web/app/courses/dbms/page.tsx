import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Database, FileQuestion } from "lucide-react";
import { dbmsRegistry as registry } from "@/lib/curriculum";
import { CourseProgressPanel } from "@/components/course-progress-panel";
import { SiteHeader } from "@/components/site-header";
import { ButtonLink, Eyebrow, SurfaceCard } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Database Management Systems",
  description: "Learn database architecture, data models, relational design, SQL, transactions and modern database systems through detailed lessons and worked practice.",
};

export default function DbmsCoursePage() {
  const publishedLessons = registry.lessons.filter((lesson) => lesson.status === "published");
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <div className="container course-page">
          <Link href="/" className="course-back-link"><ArrowLeft aria-hidden="true" size={14} /> Back to home</Link>
          <section className="course-hero">
            <Eyebrow>Course / Data systems</Eyebrow>
            <h1 className="course-title">Database<br />Management Systems</h1>
            <p className="course-description">{registry.course.description}</p>
            <div className="course-meta">
              <span><Database aria-hidden="true" size={14} /> 16-unit curriculum</span>
              <span><BookOpen aria-hidden="true" size={14} /> {publishedLessons.length} lessons published</span>
              <span><FileQuestion aria-hidden="true" size={14} /> 8 worked Unit 1 questions</span>
            </div>
          </section>

          <CourseProgressPanel lessons={publishedLessons.map((lesson) => ({ id: lesson.id }))} />

          <SurfaceCard className="principle-card">
            <div>
              <Eyebrow>Learning approach</Eyebrow>
              <h2 className="principle-title">Understand the system. Trace the reasoning. Practise the answer.</h2>
              <p className="principle-description">The course is being released in complete unit-sized milestones. The currently published material covers Unit 1 with four detailed lessons and eight fully worked practice questions. Later units will appear only when their theory and aligned practice are complete.</p>
              <p className="principle-description"><Link href="/courses/dbms/question-bank">Unit-wise worked practice</Link></p>
            </div>
            <Database aria-hidden="true" size={30} color="var(--color-accent)" />
          </SurfaceCard>

          <section className="course-curriculum" aria-labelledby="curriculum-title">
            <Eyebrow>Published curriculum</Eyebrow>
            <h2 id="curriculum-title" className="course-section-title">Unit 1: Database Management System – An Introduction</h2>
            <p className="course-description">Start with the need for managed data, then move from the three-schema architecture to the internal DBMS components and the data-model choices used in real systems.</p>
            <div className="module-list">
              {registry.modules.map((module, index) => (
                <SurfaceCard className="module-card" key={module.id}>
                  <span className="module-number">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="module-title">{module.title}</h3>
                    <p className="module-topics">{module.topicLabels.join(" · ")}</p>
                    <ul className="course-lesson-links">
                      {registry.getLessonsForModule(module.id).filter((lesson) => lesson.status === "published").map((lesson) => (
                        <li key={lesson.id}>
                          <Link href={registry.getLessonRoute(lesson.id) ?? "#"}>{lesson.title}</Link>
                          <span>{lesson.estimatedMinutes} min</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span className="module-level">{module.level}</span>
                </SurfaceCard>
              ))}
            </div>
          </section>

          <SurfaceCard className="principle-card">
            <div>
              <Eyebrow>Practice</Eyebrow>
              <h2 className="principle-title">Eight questions. Complete reasoning.</h2>
              <p className="principle-description">Attempt each question before revealing the solution. Every item in this first release is original curriculum practice, not labelled as a past-paper question.</p>
              <ButtonLink href="/courses/dbms/question-bank" variant="secondary">Open Unit 1 question bank</ButtonLink>
            </div>
            <FileQuestion aria-hidden="true" size={30} color="var(--color-accent)" />
          </SurfaceCard>
        </div>
      </main>
    </>
  );
}
