"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { createNaiveStringSearchTrace } from "../../../packages/algorithm-engine/src";

const DEFAULT_TEXT = "DATA STRUCTURES";
const DEFAULT_PATTERN = "STRUCT";

export function StringSearchLab() {
  const [text, setText] = useState(DEFAULT_TEXT);
  const [pattern, setPattern] = useState(DEFAULT_PATTERN);
  const [textDraft, setTextDraft] = useState(DEFAULT_TEXT);
  const [patternDraft, setPatternDraft] = useState(DEFAULT_PATTERN);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(650);
  const [inputError, setInputError] = useState("");
  const trace = useMemo(() => {
    try {
      return { value: createNaiveStringSearchTrace(text, pattern), error: "" };
    } catch (error) {
      return { value: null, error: error instanceof Error ? error.message : "Unable to create search trace." };
    }
  }, [text, pattern]);
  const event = trace.value?.events[step - 1];
  const complete = Boolean(trace.value && step >= trace.value.events.length);
  const activeAlignment = event?.alignment ?? 0;
  const matchedPrefix = event?.matchedPrefix ?? 0;

  useEffect(() => {
    if (!playing || !trace.value) return;
    const timer = window.setTimeout(() => {
      const nextStep = Math.min(step + 1, trace.value!.events.length);
      setStep(nextStep);
      if (nextStep >= trace.value!.events.length) setPlaying(false);
    }, speed);
    return () => window.clearTimeout(timer);
  }, [playing, step, speed, trace.value]);

  function applyInput() {
    try {
      createNaiveStringSearchTrace(textDraft, patternDraft);
      setPlaying(false);
      setStep(0);
      setText(textDraft);
      setPattern(patternDraft);
      setInputError("");
    } catch (error) {
      setInputError(error instanceof Error ? error.message : "Invalid input.");
    }
  }

  function reset() {
    setPlaying(false);
    setStep(0);
  }

  const textUnits = trace.value?.text ?? [];
  const patternUnits = trace.value?.pattern ?? [];

  return (
    <div className="container lab-detail-page string-lab-page">
      <Link href="/labs" className="course-back-link"><ArrowLeft size={14} aria-hidden="true" /> All labs</Link>
      <header className="lab-detail-header">
        <p className="eyebrow">Interactive lab / Strings</p>
        <h1>Naive substring search</h1>
        <p>Watch a pattern slide across text. Each comparison either extends the matching prefix or proves that the current alignment cannot work.</p>
        <div className="lab-complexity">
          <span><strong>Worst-case time</strong>O((n − m + 1)m)</span>
          <span><strong>Auxiliary space</strong>O(1), excluding trace history</span>
          <span><strong>Model</strong>Unicode code points</span>
        </div>
      </header>

      <section className="lab-workspace surface-card" aria-label="String search visualizer">
        <div className="lab-workspace-heading">
          <div><p className="eyebrow">Search state</p><h2>{event ? "Compare characters" : "Ready to search"}</h2></div>
          <span className="lab-step-count">Step {step} / {trace.value?.events.length ?? 0}</span>
        </div>

        <div className="string-input-controls">
          <label>Text<input aria-label="Search text" value={textDraft} maxLength={120} onChange={(e) => setTextDraft(e.target.value)} /></label>
          <label>Pattern<input aria-label="Search pattern" value={patternDraft} maxLength={40} onChange={(e) => setPatternDraft(e.target.value)} /></label>
          <button className="button-secondary" type="button" onClick={applyInput}>Apply input</button>
        </div>
        {inputError || trace.error ? <p className="lab-generation-error" role="alert">{inputError || trace.error}</p> : null}

        <div className="string-visualization" aria-label="Text and pattern alignment">
          <p className="string-row-label">Text</p>
          <div className="string-cells" role="group" aria-label="Text code points">
            {textUnits.map((unit, index) => {
              const active = event?.textIndex === index;
              const alreadyMatched = event && index >= activeAlignment && index < activeAlignment + matchedPrefix;
              return <span className={"string-cell" + (alreadyMatched ? " is-match" : "") + (active ? (event?.matched ? " is-active-match" : " is-active-mismatch") : "")} key={index}><strong>{unit === " " ? "␠" : unit}</strong><small>{index}</small></span>;
            })}
          </div>
          <p className="string-row-label">Pattern</p>
          <div className="string-cells string-pattern-cells" role="group" aria-label="Pattern code points" style={{ marginLeft: activeAlignment * 41 + "px" }}>
            {patternUnits.map((unit, index) => {
              const active = event?.patternIndex === index;
              return <span className={"string-cell" + (active ? (event?.matched ? " is-active-match" : " is-active-mismatch") : "")} key={index}><strong>{unit === " " ? "␠" : unit}</strong><small>{index}</small></span>;
            })}
          </div>
          <p className="string-alignment-note">Current alignment: text index {activeAlignment}</p>
        </div>

        <p className="lab-event-message" aria-live="polite">{event?.message ?? "Press Next or Play to compare the first pattern character against the text."}</p>
        <div className="lab-controls">
          <button className="button-primary" type="button" onClick={() => complete ? reset() : setPlaying((value) => !value)} disabled={!trace.value || trace.value.events.length === 0}>
            {playing ? <Pause size={15} /> : <Play size={15} />}{playing ? "Pause" : complete ? "Replay" : "Play"}
          </button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((value) => Math.max(0, value - 1)); }} disabled={step === 0}><ChevronLeft size={15} /> Previous</button>
          <button className="button-secondary" type="button" onClick={() => { setPlaying(false); setStep((value) => Math.min(trace.value?.events.length ?? 0, value + 1)); }} disabled={!trace.value || complete}>Next <ChevronRight size={15} /></button>
          <button className="button-secondary" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
          <label className="lab-speed-control">Speed<select aria-label="Playback speed" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}><option value={1200}>0.5×</option><option value={650}>1×</option><option value={300}>2×</option></select></label>
        </div>
        <div className="lab-progress-track" role="progressbar" aria-label="String search progress" aria-valuemin={0} aria-valuemax={trace.value?.events.length ?? 0} aria-valuenow={step}>
          <span style={{ width: (trace.value?.events.length ? (step / trace.value.events.length) * 100 : 0) + "%" }} />
        </div>
        <div className="lab-metrics">
          <span><strong>{event?.sequence !== undefined ? event.sequence + 1 : 0}</strong> comparisons shown</span>
          {complete && trace.value?.matchIndex !== null ? <span className="lab-result-found">Pattern found at code-point index {trace.value?.matchIndex}</span> : null}
          {complete && trace.value?.matchIndex === null ? <span>Pattern not found</span> : null}
        </div>
      </section>

      <section className="lab-explanation">
        <div><p className="eyebrow">What to observe</p><h2>Mismatch means shift by one</h2></div>
        <p>The naive method restarts comparison at the next text position after a mismatch. It never skips a possible alignment, so it is easy to prove correct, but repeated prefixes can cause many comparisons. KMP improves this by reusing information about the matched prefix. That optimisation belongs to the later string-matching lesson.</p>
      </section>
    </div>
  );
}
