import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import bank from "../../../content/courses/dbms/question-bank.json";

describe("DBMS learner-facing provenance", () => {
  const coursePage = readFileSync(join(process.cwd(), "app/courses/dbms/page.tsx"), "utf8");
  const questionBankPage = readFileSync(join(process.cwd(), "app/courses/dbms/question-bank/page.tsx"), "utf8");
  const learnerQuestionText = bank.units.flatMap((unit) => unit.questions.flatMap((question) => [
    question.topic,
    question.prompt,
    question.answerSummary,
    ...question.solutionSteps,
    ...question.remediation,
  ])).join(" ");

  it("keeps course and question-bank pages institution-neutral", () => {
    const forbiddenIdentity = /\\b(?:IGNOU|BCA(?:_NEW)?|MCS-207|MCS-023|PGDCA(?:-NEW)?|MSCDSA|semester|university|board)\\b/i;
    expect(coursePage).not.toMatch(forbiddenIdentity);
    expect(questionBankPage).not.toMatch(forbiddenIdentity);
    expect(learnerQuestionText).not.toMatch(forbiddenIdentity);
    expect(questionBankPage).not.toMatch(/source\\.(?:paperCode|programme)/);
  });

  it("retains exact source traceability without exposing source identity in page copy", () => {
    const sourced = bank.units.flatMap((unit) => unit.questions)
      .filter((question) => question.origin === "current-pyq-derived");
    expect(sourced).toHaveLength(34);
    expect(sourced.every((question) => question.sourceRefs.length === 1
      && question.sourceRefs[0].session.length > 0
      && question.sourceRefs[0].questionPart.length > 0
      && question.sourceRefs[0].sourceMarks > 0
      && question.sourceRefs[0].officialUrl.startsWith("https://"))).toBe(true);
    expect(questionBankPage).toContain("Source paper");
    expect(questionBankPage).toContain("past-paper-derived");
  });

  it("uses the correct entity in the employee file-system anomaly example", () => {
    const question = bank.units.find((unit) => unit.unit === 1)?.questions.find((item) => item.id === "dbms-u01-q02");
    expect(question?.solutionSteps.join(" ")).toContain("same employee");
    expect(question?.solutionSteps.join(" ")).not.toContain("same student");
  });
});
