import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpenCheck, Layers3 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Eyebrow, SurfaceCard } from "@/components/ui/primitives";
import bank from "../../../../../../content/courses/statistical-techniques/question-bank.json";
import sources from "../../../../../../content/courses/statistical-techniques/pyq-sources.json";

export const metadata: Metadata = {
  title: "Cumulative Practice Path | Statistical Techniques",
  description: "A guided, untimed review that connects one worked question from each of fourteen statistical units.",
};

const paperById = new Map(sources.papers.map((paper) => [paper.id, paper] as const));
const practiceItems = bank.units.map((unit) => ({
  unit,
  question: [...unit.questions].sort((left, right) => right.solutionSteps.length - left.solutionSteps.length)[0],
}));

export default function StatisticalCumulativePracticePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <div className="container course-page">
          <Link href="/courses/statistical-techniques" className="course-back-link">
            <ArrowLeft aria-hidden="true" size={14} /> Back to Statistical Techniques
          </Link>
          <section className="course-hero">
            <Eyebrow>Connect ideas / Guided review</Eyebrow>
            <h1 className="course-title">Cumulative<br />Practice</h1>
            <p className="course-description">
              Revisit one representative worked question from every unit. Try each question first,
              then reveal its reasoning, answer and targeted reminders. The path is untimed and
              unscored: it is practice for understanding, not an exam simulation.
            </p>
            <div className="course-meta">
              <span><Layers3 aria-hidden="true" size={14} /> {practiceItems.length} units</span>
              <span><BookOpenCheck aria-hidden="true" size={14} /> {practiceItems.length} worked questions</span>
            </div>
          </section>
          <SurfaceCard className="principle-card">
            <div>
              <Eyebrow>How to use this path</Eyebrow>
              <h2 className="principle-title">Choose the method before reaching for a formula.</h2>
              <p className="principle-description">
                For each question, identify the data type, the quantity being asked for and the
                assumptions needed. Write a short attempt before opening the solution. Compare your
                reasoning with the worked steps, not just the final number.
              </p>
            </div>
          </SurfaceCard>
          <section className="course-curriculum" aria-labelledby="cumulative-units-title">
            <Eyebrow>Fourteen connected topics</Eyebrow>
            <h2 id="cumulative-units-title" className="course-section-title">Work through the units</h2>
            <div className="module-list">
              {practiceItems.map(({ unit, question }) => {
                const sourceLabels = question.sourceRefs.map((ref) => {
                  const paper = paperById.get(ref.paperId);
                  return paper ? `${paper.session} · Q${ref.questionNumber}` : `Unresolved source · Q${ref.questionNumber}`;
                });
                return (
                  <SurfaceCard className="module-card" key={unit.unit}>
                    <span className="module-number">{String(unit.unit).padStart(2, "0")}</span>
                    <div className="stat-question-unit">
                      <h3 className="module-title">{unit.title}</h3>
                      <article className="stat-question-card">
                        <div className="stat-question-meta">
                          <span>{question.difficulty}</span>
                          <span>{question.origin === "pyq-derived" ? "PYQ-derived" : "Curriculum extension"}</span>
                        </div>
                        <h4>{question.topic}</h4>
                        <p>{question.prompt}</p>
                        <p className="stat-question-source">
                          {sourceLabels.length
                            ? `Verified paper reference: ${sourceLabels.join("; ")}`
                            : "Curriculum extension: no direct source question is claimed."}
                        </p>
                        <details className="stat-question-solution">
                          <summary>Reveal worked answer and feedback</summary>
                          <p><strong>Answer:</strong> {question.answerSummary}</p>
                          <ol>{question.solutionSteps.map((step, index) => <li key={index}>{step}</li>)}</ol>
                          <h5>Common mistakes and remediation</h5>
                          <ul>{question.remediation.map((item, index) => <li key={index}>{item}</li>)}</ul>
                        </details>
                      </article>
                    </div>
                  </SurfaceCard>
                );
              })}
            </div>
          </section>
          <p className="course-description">
            For more questions within a specific topic, return to the{" "}
            <Link href="/courses/statistical-techniques/question-bank">unit-wise question bank</Link>.
          </p>
        </div>
      </main>
    </>
  );
}
