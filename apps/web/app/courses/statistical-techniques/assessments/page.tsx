"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ClipboardCheck, RotateCcw } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Eyebrow, SurfaceCard } from "@/components/ui/primitives";
import { evaluateAssessmentAnswer, getAssessmentFeedback, statisticalAssessments, summarizeAssessmentResults, type AssessmentResult } from "@/lib/statistical-assessment";

const STORAGE_KEY = "algorithm-atlas-statistical-assessment-v1";
function readResults(): AssessmentResult[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is AssessmentResult => typeof item === "object" && item !== null
      && typeof item.unit === "number" && typeof item.questionId === "string"
      && typeof item.selectedOptionId === "string" && typeof item.correct === "boolean"
      && typeof item.score === "number" && typeof item.attemptedAt === "string");
  } catch { return []; }
}

export default function StatisticalAssessmentsPage() {
  const [results, setResults] = useState<AssessmentResult[]>([]);
  const [selected, setSelected] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState<Record<number, AssessmentResult>>({});
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { setResults(readResults()); setHydrated(true); }, []);
  const summary = useMemo(() => summarizeAssessmentResults(results), [results]);

  function check(unit: number, questionId: string) {
    const optionId = selected[unit];
    if (!optionId) return;
    const result = evaluateAssessmentAnswer(unit, questionId, optionId);
    const next = [...results, result];
    setResults(next);
    setChecked((current) => ({ ...current, [unit]: result }));
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* Keep this session usable when storage is unavailable. */ }
  }

  function resetUnit(unit: number) {
    setSelected((current) => { const next = { ...current }; delete next[unit]; return next; });
    setChecked((current) => { const next = { ...current }; delete next[unit]; return next; });
  }

  return <>
    <SiteHeader />
    <main id="main-content" className="container course-page">
      <Link href="/courses/statistical-techniques" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> Back to Statistical Techniques</Link>
      <section className="course-hero">
        <Eyebrow>Unit checks / Retrieval practice</Eyebrow>
        <h1 className="course-title">Statistical<br />Assessments</h1>
        <p className="course-description">One focused, automatically checked question from each unit. Wrong answers expose the specific misconception; worked steps link the check back to the underlying practice question.</p>
        <div className="course-meta"><span><ClipboardCheck size={14} /> {statisticalAssessments.length} unit checks</span><span><CheckCircle2 size={14} /> Immediate feedback</span><span>Latest results saved in this browser</span></div>
      </section>

      <SurfaceCard className="stat-assessment-summary">
        <div className="course-progress-heading">
          <div><Eyebrow>Latest evidence</Eyebrow><h2>Unit check results</h2></div>
          <span className="course-progress-percent">{hydrated ? summary.latestScorePercent : 0}%</span>
        </div>
        <div className="progress-track" role="progressbar" aria-label="Latest correct unit checks" aria-valuemin={0} aria-valuemax={100} aria-valuenow={hydrated ? summary.latestScorePercent : 0}><span style={{ width: `${hydrated ? summary.latestScorePercent : 0}%` }} /></div>
        <p className="principle-description">{hydrated ? `${summary.correctUnits} of ${summary.totalUnits} latest unit checks correct · ${summary.attemptedUnits} units attempted` : "Loading saved results…"}</p>
        <p className="principle-description">This is a snapshot of the latest answer per unit, not a claim of mastery. Revisit lessons and retry after correcting gaps.</p>
      </SurfaceCard>

      <section className="course-curriculum" aria-labelledby="unit-checks-title">
        <Eyebrow>Balanced unit coverage</Eyebrow>
        <h2 id="unit-checks-title" className="course-section-title">Fourteen focused checks</h2>
        <div className="module-list">
          {statisticalAssessments.map((assessment) => {
            const result = checked[assessment.unit];
            const latest = [...results].reverse().find((item) => item.unit === assessment.unit);
            return <SurfaceCard className="stat-assessment-card" key={assessment.questionId}>
              <div className="stat-question-unit">
                <div className="stat-question-meta"><span>Unit {assessment.unit}</span><span>{assessment.topic}</span>{latest ? <span>{latest.correct ? "Latest: correct" : "Latest: review needed"}</span> : <span>Not attempted</span>}</div>
                <h3 className="module-title">{assessment.sourceQuestion.topic}</h3>
                <p>{assessment.prompt}</p>
                <fieldset className="stat-assessment-options">
                  <legend>Choose one answer</legend>
                  {assessment.options.map((option) => <label key={option.id} className="stat-assessment-option">
                    <input type="radio" name={`unit-${assessment.unit}`} value={option.id} checked={selected[assessment.unit] === option.id} onChange={() => { setSelected((current) => ({ ...current, [assessment.unit]: option.id })); setChecked((current) => { const next = { ...current }; delete next[assessment.unit]; return next; }); }} />
                    <span>{option.label}</span>
                  </label>)}
                </fieldset>
                <div className="stat-assessment-actions">
                  <button type="button" className="button button-primary" disabled={!selected[assessment.unit]} onClick={() => check(assessment.unit, assessment.questionId)}>Check answer</button>
                  <button type="button" className="button button-secondary" onClick={() => resetUnit(assessment.unit)}><RotateCcw size={14} aria-hidden="true" /> Try again</button>
                </div>
                {result ? <div className={result.correct ? "stat-assessment-feedback is-correct" : "stat-assessment-feedback is-incorrect"} role="status">
                  <strong>{result.correct ? "Correct" : "Not quite"}</strong>
                  <p>{getAssessmentFeedback(assessment.unit, assessment.questionId, result.selectedOptionId)}</p>
                  {!result.correct ? <p><strong>Why this option fails:</strong> {getAssessmentFeedback(assessment.unit, assessment.questionId, result.selectedOptionId)}</p> : null}
                  <details className="stat-question-solution">
                    <summary>Review worked answer and remediation</summary>
                    <p><strong>Answer:</strong> {assessment.sourceQuestion.answerSummary}</p>
                    <ol>{assessment.sourceQuestion.solutionSteps.map((step, index) => <li key={index}>{step}</li>)}</ol>
                    <h4>Common mistakes and remediation</h4>
                    <ul>{assessment.sourceQuestion.remediation.map((item, index) => <li key={index}>{item}</li>)}</ul>
                  </details>
                </div> : null}
              </div>
            </SurfaceCard>;
          })}
        </div>
      </section>
      <SurfaceCard className="principle-card"><div><Eyebrow>How to use results</Eyebrow><h2 className="principle-title">A wrong answer is diagnostic data.</h2><p className="principle-description">Read the feedback, reopen the relevant lesson, redo the worked problem without looking, then attempt the check again. Results remain in this browser and are not synced across devices.</p><Link href="/courses/statistical-techniques/question-bank">Continue with the complete worked question bank</Link></div></SurfaceCard>
    </main>
  </>;
}
