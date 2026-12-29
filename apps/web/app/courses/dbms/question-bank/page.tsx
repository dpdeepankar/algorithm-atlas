import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpenCheck, FileQuestion } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Eyebrow, SurfaceCard } from "@/components/ui/primitives";
import bank from "../../../../../../content/courses/dbms/question-bank.json";
import { dbmsRegistry } from "@/lib/curriculum";

export const metadata: Metadata = {
  title: "DBMS Unit-wise Worked Practice | Database Management Systems",
  description: "Unit-wise database questions with complete worked solutions and targeted remediation.",
};

const publishedModuleIds = new Set(dbmsRegistry.modules
  .filter((module) => dbmsRegistry.getLessonsForModule(module.id).some((lesson) => lesson.status === "published"))
  .map((module) => module.id));
const publishedUnits = bank.units.filter((unit) =>
  publishedModuleIds.has(`dbms-module-${String(unit.unit).padStart(2, "0")}`),
);
const questionCount = publishedUnits.reduce((total, unit) => total + unit.questions.length, 0);

export default function DbmsQuestionBankPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <div className="container course-page">
          <Link href="/courses/dbms" className="course-back-link"><ArrowLeft aria-hidden="true" size={14} /> Back to Database Management Systems</Link>
          <section className="course-hero">
            <Eyebrow>Worked practice / Unit-wise question bank</Eyebrow>
            <h1 className="course-title">Question<br />Bank</h1>
            <p className="course-description">Attempt each question before opening its solution. The worked steps explain not only the answer, but also how to recognise the concept and avoid common mistakes.</p>
            <div className="course-meta">
              <span><BookOpenCheck aria-hidden="true" size={14} /> {publishedUnits.length} units published</span>
              <span><FileQuestion aria-hidden="true" size={14} /> {questionCount} questions</span>
              <span>All items labelled as original curriculum practice</span>
            </div>
          </section>
          <SurfaceCard className="principle-card">
            <div>
              <Eyebrow>Provenance matters</Eyebrow>
              <h2 className="principle-title">Practice questions are not falsely labelled as PYQs.</h2>
              <p className="principle-description">This release contains original curriculum-practice questions. Past-paper-derived items will be added only after the exact source question, paper session and current-unit mapping have been checked. No unsupported source claims are made.</p>
            </div>
          </SurfaceCard>
          <section className="course-curriculum" aria-labelledby="question-units-title">
            <Eyebrow>Unit-wise practice</Eyebrow>
            <h2 id="question-units-title" className="course-section-title">Questions, solutions and remediation</h2>
            <div className="module-list">
              {publishedUnits.map((unit) => (
                <SurfaceCard className="module-card" key={unit.unit}>
                  <span className="module-number">{String(unit.unit).padStart(2, "0")}</span>
                  <div className="stat-question-unit">
                    <h3 className="module-title">{unit.title}</h3>
                    <p className="module-topics">{unit.questions.length} questions · curriculum practice</p>
                    <div className="stat-question-list">
                      {unit.questions.map((question) => (
                        <article className="stat-question-card" key={question.id}>
                          <div className="stat-question-meta">
                            <span>{question.marks} marks</span>
                            <span>{question.difficulty}</span>
                            <span>Curriculum practice</span>
                          </div>
                          <h4>{question.topic}</h4>
                          <p>{question.prompt}</p>
                          <details className="stat-question-solution">
                            <summary>Reveal worked solution and feedback</summary>
                            <p><strong>Answer:</strong> {question.answerSummary}</p>
                            <ol>{question.solutionSteps.map((step, index) => <li key={index}>{step}</li>)}</ol>
                            <h5>Common mistakes and remediation</h5>
                            <ul>{question.remediation.map((item, index) => <li key={index}>{item}</li>)}</ul>
                          </details>
                        </article>
                      ))}
                    </div>
                  </div>
                </SurfaceCard>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
