"use client";

import { useEffect, useState } from "react";
import paper from "../../../content/courses/dbms/practice-papers/paper-03.json";

type Part = { id: string; marks: number; topic: string; prompt: string; answer: string; marking: string[] };
type Section = { id: string; number: number; title: string; compulsory: boolean; marks: number; parts: Part[] };

function clock(seconds: number) {
  return `${String(Math.floor(seconds / 3600)).padStart(2, "0")}:${String(Math.floor((seconds % 3600) / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

export function DbmsPracticePaperThree() {
  const sections = paper.sections as Section[];
  const [remaining, setRemaining] = useState(paper.durationMinutes * 60);
  const [selected, setSelected] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const optional = sections.filter((section) => !section.compulsory);
  const selectedMarks = optional.filter((section) => selected.includes(section.id)).reduce((sum, section) => sum + section.marks, 0);

  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => {
      setRemaining((value) => {
        if (value <= 1) {
          setSubmitted(true);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted]);

  function toggleSection(id: string) {
    setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : current.length < 3 ? [...current, id] : current);
  }

  return (
    <div className="dbms-assessment">
      <div className="dbms-assessment-toolbar">
        <div>
          <span className="dbms-assessment-eyebrow">Original curriculum practice · Paper 3</span>
          <h2>{paper.title}</h2>
          <p>180 minutes · 100 marks · Q1 compulsory + any three of Q2–Q5</p>
        </div>
        <div className="dbms-assessment-timer" aria-live="off" aria-label={`Time remaining ${clock(remaining)}`}>
          <span>Time remaining</span>
          <strong>{clock(remaining)}</strong>
        </div>
      </div>

      <div className="dbms-assessment-instructions">
        <h3>Instructions</h3>
        <ul>{paper.instructions.map((instruction) => <li key={instruction}>{instruction}</li>)}</ul>
        <p><strong>Selection:</strong> {selected.length} of 3 optional questions selected · {selectedMarks} optional marks selected.</p>
      </div>

      {sections.map((section) => {
        const isSelected = section.compulsory || selected.includes(section.id);
        return (
          <section className="dbms-assessment-question" key={section.id} aria-labelledby={`${section.id}-title`}>
            <div className="dbms-assessment-question-meta">
              <span>Question {section.number}</span><span>{section.marks} marks</span><span>{section.compulsory ? "Compulsory" : "Optional"}</span>
            </div>
            <h3 id={`${section.id}-title`}>{section.title}</h3>
            {!section.compulsory && (
              <label className="dbms-assessment-answer">
                <span><input type="checkbox" checked={selected.includes(section.id)} disabled={submitted || (!selected.includes(section.id) && selected.length >= 3)} onChange={() => toggleSection(section.id)} /> Attempt this question</span>
              </label>
            )}
            {section.parts.map((part, index) => (
              <article key={part.id} className="dbms-assessment-question">
                <div className="dbms-assessment-question-meta"><span>Part {String.fromCharCode(97 + index)}</span><span>{part.marks} marks</span><span>{part.topic}</span></div>
                <p className="dbms-assessment-prompt">{part.prompt}</p>
                <label className="dbms-assessment-answer">
                  <span>Your answer</span>
                  <textarea rows={5} disabled={submitted || (!section.compulsory && !isSelected)} value={answers[part.id] ?? ""} onChange={(event) => setAnswers((current) => ({ ...current, [part.id]: event.target.value }))} aria-label={`Your answer: Question ${section.number} part ${index + 1}`} placeholder="Write your answer and show the reasoning..." />
                </label>
                {submitted && (
                  <div className="dbms-assessment-solution">
                    <h4>Worked answer</h4>
                    <p>{part.answer}</p>
                    <h5>Marking points</h5>
                    <ul>{part.marking.map((point) => <li key={point}>{point}</li>)}</ul>
                  </div>
                )}
              </article>
            ))}
          </section>
        );
      })}

      {submitted && (
        <section className="dbms-assessment-solution" aria-labelledby="paper-marking-guidance">
          <h3 id="paper-marking-guidance">Overall marking guidance</h3>
          <ul>{paper.markingGuidance.map((point) => <li key={point}>{point}</li>)}</ul>
        </section>
      )}

      {!submitted ? (
        <div className="dbms-assessment-submit">
          <p>Q1 is compulsory. Select exactly three optional questions before submitting. The timer submits automatically at zero.</p>
          <button type="button" disabled={selected.length !== 3} onClick={() => setSubmitted(true)}>Submit paper and reveal worked solutions</button>
        </div>
      ) : (
        <div className="dbms-assessment-complete" role="status">
          <h3>Practice attempt complete</h3>
          <p>Compare your responses with the model reasoning and marking points. This page does not save answers or calculate a readiness score.</p>
        </div>
      )}
    </div>
  );
}
