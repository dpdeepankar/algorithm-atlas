import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpenCheck, FileQuestion } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Eyebrow, SurfaceCard } from "@/components/ui/primitives";
import bank from "../../../../../../content/courses/statistical-techniques/question-bank.json";
import sources from "../../../../../../content/courses/statistical-techniques/pyq-sources.json";

export const metadata: Metadata = {
  title: "Past-Paper Practice Bank | Statistical Techniques",
  description: "Fourteen units of past-paper-derived statistical practice with worked solutions and targeted remediation.",
};

const paperById = new Map(sources.papers.map((paper) => [paper.id, paper] as const));
const questionCount = bank.units.reduce((total, unit) => total + unit.questions.length, 0);

export default function StatisticalQuestionBankPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <div className="container course-page">
          <Link href="/courses/statistical-techniques" className="course-back-link"><ArrowLeft aria-hidden="true" size={14} /> Back to Statistical Techniques</Link>
          <section className="course-hero">
            <Eyebrow>Past-paper patterns / Worked practice</Eyebrow>
            <h1 className="course-title">Question<br />Bank</h1>
            <p className="course-description">Practise paraphrased questions based on verified past-paper patterns. Each item includes a complete worked route, final result and targeted advice for common mistakes.</p>
            <div className="course-meta">
              <span><BookOpenCheck aria-hidden="true" size={14} /> {bank.units.length} units</span>
              <span><FileQuestion aria-hidden="true" size={14} /> {questionCount} questions</span>
              <span>{sources.papers.length} verified source papers · {sources.papers[0]?.session}–{sources.papers[sources.papers.length - 1]?.session}</span>
            </div>
          </section>
          <SurfaceCard className="principle-card">
            <div>
              <Eyebrow>How this bank is built</Eyebrow>
              <h2 className="principle-title">Past-paper pattern first. Reasoning always.</h2>
              <p className="principle-description">PYQ-derived items are paraphrased and use changed values or contexts; they are not verbatim reproductions. A small number of curriculum-extension items cover a unit where no direct question on that specific topic was found in the reviewed papers. Open a solution only after attempting the question.</p>
            </div>
          </SurfaceCard>
          <section className="course-curriculum" aria-labelledby="question-units-title">
            <Eyebrow>Unit-wise practice</Eyebrow>
            <h2 id="question-units-title" className="course-section-title">Questions, solutions and remediation</h2>
            <div className="module-list">
              {bank.units.map((unit) => (
                <SurfaceCard className="module-card" key={unit.unit}>
                  <span className="module-number">{String(unit.unit).padStart(2, "0")}</span>
                  <div className="stat-question-unit">
                    <h3 className="module-title">{unit.title}</h3>
                    <p className="module-topics">{unit.questions.length} questions · {unit.questions.filter((question) => question.origin === "pyq-derived").length} past-paper-derived</p>
                    <div className="stat-question-list">
                      {unit.questions.map((question) => {
                        const sourceLabels = question.sourceRefs.map((ref) => {
                          const paper = paperById.get(ref.paperId);
                          return paper ? `${paper.session} · Q${ref.questionNumber}` : `Unresolved source · Q${ref.questionNumber}`;
                        });
                        return (
                          <article className="stat-question-card" key={question.id}>
                            <div className="stat-question-meta">
                              <span>{question.marks} marks</span>
                              <span>{question.difficulty}</span>
                              <span>{question.origin === "pyq-derived" ? "PYQ-derived" : "Curriculum extension"}</span>
                            </div>
                            <h4>{question.topic}</h4>
                            <p>{question.prompt}</p>
                            <p className="stat-question-source">{sourceLabels.length ? `Past-paper pattern: ${sourceLabels.join("; ")}` : "Additional coverage: no direct question on this specific topic was located in the reviewed papers."}</p>
                            <details className="stat-question-solution">
                              <summary>Reveal worked solution and feedback</summary>
                              <p><strong>Answer:</strong> {question.answerSummary}</p>
                              <ol>{question.solutionSteps.map((step, index) => <li key={index}>{step}</li>)}</ol>
                              <h5>Common mistakes and remediation</h5>
                              <ul>{question.remediation.map((item, index) => <li key={index}>{item}</li>)}</ul>
                            </details>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                </SurfaceCard>
              ))}
            </div>
          </section>
          <SurfaceCard className="principle-card">
            <div>
              <Eyebrow>Source coverage</Eyebrow>
              <h2 className="principle-title">{sources.papers.length} verified papers, with transparent gaps.</h2>
              <p className="principle-description">The reviewed source set runs from {sources.papers[0]?.session} through {sources.papers[sources.papers.length - 1]?.session}. Each source link opens the original paper. Unit 14 is clearly labelled as curriculum-extension practice because no direct cluster-sampling question was found in the reviewed papers.</p>
              <ul className="stat-pyq-source-list">{sources.papers.map((paper) => <li key={paper.id}><a href={paper.officialUrl} target="_blank" rel="noreferrer">{paper.session} · Open original paper</a></li>)}</ul>
            </div>
          </SurfaceCard>
        </div>
      </main>
    </>
  );
}
