"use client";

import { useEffect, useState } from "react";

type Question = {
  id: string;
  topic: string;
  marks: number;
  difficulty: string;
  prompt: string;
  answerSummary: string;
  solutionSteps: string[];
  remediation: string[];
};

type Props = {
  unit: number;
  scopeLabel?: string;
  title: string;
  durationMinutes: number;
  maxMarks: number;
  questions: Question[];
};

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

export function DbmsUnitAssessment({ unit, title, durationMinutes, maxMarks, questions, scopeLabel = "Unit" }: Props) {
  const [attempt, setAttempt] = useState({
    remainingSeconds: durationMinutes * 60,
    answers: {} as Record<string, string>,
    submitted: false,
  });
  const { remainingSeconds, answers, submitted } = attempt;
  const answeredCount = Object.values(answers).filter((answer) => answer.trim().length > 0).length;

  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => {
      setAttempt((current) => {
        if (current.submitted) return current;
        const remaining = Math.max(0, current.remainingSeconds - 1);
        return { ...current, remainingSeconds: remaining, submitted: remaining === 0 };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted]);

  return (
    <section className="dbms-assessment" aria-labelledby="assessment-title">
      <div className="dbms-assessment-toolbar">
        <div>
          <span className="dbms-assessment-eyebrow">{scopeLabel} {String(unit).padStart(2, "0")} · Timed practice</span>
          <h2 id="assessment-title">{title}</h2>
          <p>{questions.length} questions · {maxMarks} marks · {durationMinutes} minutes</p>
        </div>
        <div className="dbms-assessment-timer" aria-live="off" aria-label={`Time remaining ${formatTime(remainingSeconds)}`}>
          <span>Time remaining</span>
          <strong>{formatTime(remainingSeconds)}</strong>
        </div>
      </div>

      <div className="dbms-assessment-status" aria-live="polite">
        <span>{answeredCount} of {questions.length} responses drafted</span>
        <span>{submitted ? "Attempt submitted" : "Responses are held in this tab only"}</span>
      </div>

      {questions.map((question, index) => (
        <article className="dbms-assessment-question" key={question.id}>
          <div className="dbms-assessment-question-meta">
            <span>Question {index + 1}</span>
            <span>{question.marks} marks</span>
            <span>{question.difficulty}</span>
          </div>
          <h3>{question.topic}</h3>
          <p className="dbms-assessment-prompt">{question.prompt}</p>
          <label className="dbms-assessment-answer">
            <span>Your answer</span>
            <textarea
              value={answers[question.id] ?? ""}
              onChange={(event) => setAttempt((current) => ({ ...current, answers: { ...current.answers, [question.id]: event.target.value } }))}
              disabled={submitted}
              rows={5}
              placeholder="Write your answer and show the reasoning..."
              aria-label={`Your answer to question ${index + 1}: ${question.topic}`}
            />
          </label>
          {submitted && (
            <div className="dbms-assessment-solution">
              <h4>Worked answer</h4>
              <p>{question.answerSummary}</p>
              <h5>Solution steps</h5>
              <ol>{question.solutionSteps.map((step, stepIndex) => <li key={stepIndex}>{step}</li>)}</ol>
              <h5>Common mistakes to check</h5>
              <ul>{question.remediation.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}</ul>
            </div>
          )}
        </article>
      ))}

      {!submitted ? (
        <div className="dbms-assessment-submit">
          <p>Submitting ends the attempt and reveals all worked solutions. The timer also submits automatically at zero.</p>
          <button type="button" onClick={() => setAttempt((current) => ({ ...current, submitted: true }))}>Submit assessment and reveal solutions</button>
        </div>
      ) : (
        <div className="dbms-assessment-complete" role="status">
          <h3>Attempt complete</h3>
          <p>Review your work against the model reasoning. This page does not save responses or calculate a mastery/readiness score.</p>
        </div>
      )}
    </section>
  );
}
