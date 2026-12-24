"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";

type Pattern = {
  id: string;
  slug: string;
  title: string;
  sequence: number;
  recognitionSignals: string;
  formalModel: string;
  prerequisites: string;
  applicability: string;
  counterexamples: string;
  invariant: string;
  complexity: string;
  workedExamples: string[];
  progressivePractice: string[];
  theoryLessonIds: string[];
  scopeNote?: string;
};

type TheoryLesson = { id: string; title: string; slug: string; moduleSlug: string };
const STORAGE_KEY = "algorithm-atlas.pattern-progress.v1";
const CHANGE_EVENT = "algorithm-atlas:pattern-progress-change";

function subscribeToProgress(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function getProgressSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getServerProgressSnapshot() {
  return "[]";
}

export function PatternCatalog({ patterns, theoryLessons }: { patterns: Pattern[]; theoryLessons: TheoryLesson[] }) {
  const [query, setQuery] = useState("");
  const progressSnapshot = useSyncExternalStore(subscribeToProgress, getProgressSnapshot, getServerProgressSnapshot);
  const completed = useMemo(() => {
    try {
      const parsed: unknown = JSON.parse(progressSnapshot);
      return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : [];
    } catch {
      return [];
    }
  }, [progressSnapshot]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return patterns;
    return patterns.filter((pattern) =>
      [pattern.id, pattern.title, pattern.recognitionSignals, pattern.formalModel, pattern.applicability]
        .some((value) => value.toLowerCase().includes(term)),
    );
  }, [patterns, query]);

  function toggle(id: string) {
    const next = completed.includes(id) ? completed.filter((item) => item !== id) : [...completed, id];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Keep the current view usable when browser storage is unavailable.
    }
  }

  const count = patterns.filter((pattern) => completed.includes(pattern.id)).length;
  const percent = patterns.length ? Math.round((count / patterns.length) * 100) : 0;

  return (
    <section className="pattern-catalog" aria-label="Algorithmic patterns">
      <div className="pattern-progress surface-card">
        <div>
          <p className="eyebrow">Your pattern progress</p>
          <p className="pattern-progress-count">{count} of {patterns.length} patterns mastered</p>
          <p className="muted">Progress is stored in this browser on this device.</p>
        </div>
        <div className="pattern-progress-meter" role="progressbar" aria-label="Patterns mastered" aria-valuemin={0} aria-valuemax={patterns.length} aria-valuenow={count}>
          <span style={{ width: percent + "%" }} />
        </div>
        <strong>{percent}%</strong>
      </div>

      <label className="pattern-search-label" htmlFor="pattern-search">Search patterns</label>
      <input id="pattern-search" className="pattern-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try sliding window, monotonic, DP..." />
      <p className="muted" aria-live="polite">Showing {filtered.length} of {patterns.length} patterns</p>

      <div className="pattern-list">
        {filtered.map((pattern) => (
          <article className="pattern-card surface-card" key={pattern.id}>
            <div className="pattern-card-heading">
              <span className="module-number">{String(pattern.sequence).padStart(2, "0")}</span>
              <div>
                <p className="eyebrow">{pattern.id}</p>
                <h2>{pattern.title}</h2>
              </div>
              <label className="pattern-complete">
                <input type="checkbox" checked={completed.includes(pattern.id)} onChange={() => toggle(pattern.id)} />
                Mastered
              </label>
            </div>
            <p><strong>Recognition signals:</strong> {pattern.recognitionSignals}</p>
            <p><strong>Formal model:</strong> {pattern.formalModel}</p>
            <p><strong>Prerequisites:</strong> {pattern.prerequisites}</p>
            <p><strong>Applicability:</strong> {pattern.applicability}</p>
            <p><strong>Counterexamples:</strong> {pattern.counterexamples}</p>
            <p><strong>Invariant / state:</strong> {pattern.invariant}</p>
            <p><strong>Complexity:</strong> {pattern.complexity}</p>
            {pattern.scopeNote ? <p className="muted"><strong>Coverage note:</strong> {pattern.scopeNote}</p> : null}
            <details>
              <summary>Worked examples and progressive practice</summary>
              <h3>Worked examples</h3>
              <ol>{pattern.workedExamples.map((example) => <li key={example}>{example}</li>)}</ol>
              <h3>Practice progression</h3>
              <ol>{pattern.progressivePractice.map((task) => <li key={task}>{task}</li>)}</ol>
            </details>
            <div className="pattern-theory-links">
              <strong>Theory prerequisites:</strong>
              {pattern.theoryLessonIds.map((id) => {
                const lesson = theoryLessons.find((item) => item.id === id);
                return lesson ? <Link key={id} href={`/learn/dsa/${lesson.moduleSlug}/${lesson.slug}`}>{lesson.title}</Link> : <span key={id}>Missing theory mapping: {id}</span>;
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
