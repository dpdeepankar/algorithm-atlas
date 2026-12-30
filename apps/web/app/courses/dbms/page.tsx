import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Database, FileQuestion } from "lucide-react";
import { dbmsRegistry as registry } from "@/lib/curriculum";
import bank from "../../../../../content/courses/dbms/question-bank.json";
import { CourseProgressPanel } from "@/components/course-progress-panel";
import { SiteHeader } from "@/components/site-header";
import { ButtonLink, Eyebrow, SurfaceCard } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Database Management Systems",
  description: "Learn database architecture, data models, relational design, SQL, transactions and modern database systems through detailed lessons and worked practice.",
};

export default function DbmsCoursePage() {
  const publishedLessons = registry.lessons.filter((lesson) => lesson.status === "published");
  const publishedModules = registry.modules.filter((module) =>
    registry.getLessonsForModule(module.id).some((lesson) => lesson.status === "published"),
  );
  const publishedModuleIds = new Set(publishedModules.map((module) => module.id));
  const publishedQuestionUnits = bank.units.filter((unit) =>
    publishedModuleIds.has(`dbms-module-${String(unit.unit).padStart(2, "0")}`),
  );
  const publishedQuestions = publishedQuestionUnits.reduce((total, unit) => total + unit.questions.length, 0);
  const derivedQuestions = publishedQuestionUnits.reduce((total, unit) => total + unit.questions.filter((question) => question.origin === "current-pyq-derived").length, 0);
  const originalQuestions = publishedQuestions - derivedQuestions;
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
              <span><FileQuestion aria-hidden="true" size={14} /> {publishedQuestions} worked questions</span>
            </div>
          </section>

          <CourseProgressPanel lessons={publishedLessons.map((lesson) => ({ id: lesson.id }))} />

          <SurfaceCard className="principle-card">
            <div>
              <Eyebrow>Learning approach</Eyebrow>
              <h2 className="principle-title">Understand the system. Trace the reasoning. Practise the answer.</h2>
              <p className="principle-description">All 16 units and 77 theory lessons are published, with 162 worked practice questions (128 original and 34 current-code-derived). Practice includes 16 unit and four block assessments, three original full-length papers, and ten validated PostgreSQL 16 practical sessions. A unit-by-unit revision and quick-reference guide is also available. Sourced practice preserves exact question-level provenance. Route and responsive smoke checks have passed; lesson depth, solution correctness and full accessibility conformance remain under review.</p>
              <p className="principle-description"><Link href="/courses/dbms/question-bank">Unit-wise worked practice</Link> · <Link href="/courses/dbms/assessments">16 timed unit assessments</Link> · <Link href="/courses/dbms/assessments/blocks">4 timed block assessments</Link> · <Link href="/courses/dbms/practice-papers">Full-length practice papers, including three complete papers</Link> · <Link href="/courses/dbms/practicals">Ten DBMS practical sessions</Link> · <Link href="/courses/dbms/revision">DBMS revision and quick reference</Link></p>
            </div>
            <Database aria-hidden="true" size={30} color="var(--color-accent)" />
          </SurfaceCard>

          <section className="course-curriculum" aria-labelledby="curriculum-title">
            <Eyebrow>Published curriculum</Eyebrow>
            <h2 id="curriculum-title" className="course-section-title">Published units</h2>
            <p className="course-description">Follow the published units in sequence. Each module links its completed lessons and topic coverage.</p>
            <div className="module-list">
              {publishedModules.map((module, index) => (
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
              <h2 className="principle-title">{publishedQuestions} questions. Complete reasoning.</h2>
              <p className="principle-description">Attempt each question before revealing the solution. The published bank includes {originalQuestions} original curriculum-practice items and {derivedQuestions} paraphrased MCS-207-derived items. Sourced exercises retain their paper, session, question-part and official-URL provenance.</p>
              <ButtonLink href="/courses/dbms/question-bank" variant="secondary">Open worked question bank</ButtonLink>
            </div>
            <FileQuestion aria-hidden="true" size={30} color="var(--color-accent)" />
          </SurfaceCard>
        </div>
      </main>
    </>
  );
}
