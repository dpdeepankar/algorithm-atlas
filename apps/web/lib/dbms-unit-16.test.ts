import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "../../../content/courses/dbms/manifest.json";
import bank from "../../../content/courses/dbms/question-bank.json";
import { dbmsRegistry } from "./curriculum";

describe("DBMS Unit 16 emerging database models", () => {
  const lessonDirectory = join(process.cwd(), "../../content/courses/dbms/lessons");
  const lessons = manifest.lessons.filter((lesson) => lesson.moduleId === "dbms-module-16");
  const unit = bank.units.find((entry) => entry.unit === 16);
  const content = () => lessons.map((lesson) => readFileSync(join(lessonDirectory, lesson.contentPath.split("/").at(-1)!), "utf8")).join("\n");

  it("publishes six sequential lessons with stable prerequisite chaining", () => {
    expect(manifest.modules).toHaveLength(16);
    expect(lessons).toHaveLength(6);
    expect(lessons.map((lesson) => lesson.sequence)).toEqual([72, 73, 74, 75, 76, 77]);
    expect(new Set(lessons.map((lesson) => lesson.id)).size).toBe(6);
    expect(lessons.every((lesson) => lesson.status === "published")).toBe(true);
    expect(dbmsRegistry.lessons.filter((lesson) => lesson.status === "published")).toHaveLength(77);
    expect(lessons[0].prerequisiteLessonIds).toContain("dbms-lesson-u15-key-value-document");
    for (let index = 1; index < lessons.length; index++) {
      expect(lessons[index].prerequisiteLessonIds).toContain(lessons[index - 1].id);
    }
  });

  it("covers all eight required Unit 16 topic families with substantive explanations", () => {
    const source = content();
    for (const pattern of [
      /distributed database/i, /homogeneous/i, /heterogeneous/i, /transparency/i,
      /horizontal fragmentation/i, /vertical fragmentation/i, /replication/i,
      /semijoin/i, /communication cost/i, /event-condition-action|ECA/i,
      /trigger/i, /XML/i, /namespace/i, /XSD/i, /XPath/i, /XQuery/i,
      /blockchain/i, /consensus/i, /hash/i, /multimedia/i, /object storage/i,
      /web application/i, /parameterised queries/i
    ]) expect(source).toMatch(pattern);
    expect(source).toMatch(/Worked example 1/i);
    expect(source).toMatch(/Exam answer structure/i);
    expect(source).toMatch(/failure|failure modes/i);
    expect(source).toMatch(/When not to use|When not to distribute/i);
  });

  it("preserves eight original questions and adds four fully worked sourced exercises", () => {
    const original = unit?.questions.filter((question) => question.origin === "curriculum-practice") ?? [];
    const derived = unit?.questions.filter((question) => question.origin === "current-pyq-derived") ?? [];
    expect(original).toHaveLength(8);
    expect(derived).toHaveLength(4);
    expect(unit?.questions).toHaveLength(12);
    expect(new Set(unit?.questions.map((question) => question.id)).size).toBe(12);
    for (const question of original) {
      expect(question.sourceRefs).toHaveLength(0);
      expect(question.marks).toBeGreaterThan(0);
      expect(question.prompt.length).toBeGreaterThan(40);
      expect(question.answerSummary.length).toBeGreaterThan(0);
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(6);
      expect(question.remediation.length).toBeGreaterThanOrEqual(2);
    }
    const expectedSources = [
      ["mcs207-2024-dec", "Q5(c)", "December 2024", 5],
      ["mcs207-2025-jun", "Q5(a)", "June 2025", 5],
      ["mcs207-2025-jun", "Q5(b)", "June 2025", 5],
      ["mcs207-2025-dec", "Q5(d)", "December 2025", 5],
    ];
    for (const [index, question] of derived.entries()) {
      expect(question.marks).toBe(8);
      expect(question.prompt.length).toBeGreaterThan(80);
      expect(question.answerSummary.length).toBeGreaterThan(40);
      expect(question.solutionSteps).toHaveLength(8);
      expect(question.remediation).toHaveLength(2);
      expect(question.sourceRefs).toHaveLength(1);
      const source = question.sourceRefs[0];
      expect([source.sourceId, source.questionPart, source.session, source.sourceMarks]).toEqual(expectedSources[index]);
      expect(source.paperCode).toBe("MCS-207");
      expect(source.programme).toBe("PGDCA-NEW");
      expect(source.officialUrl).toMatch(/^https:\/\//);
    }
  });

  it("keeps learner-facing content institution-neutral", () => {
    const questions = (unit?.questions ?? []).flatMap((question) => [
      question.topic, question.prompt, question.answerSummary,
      ...question.solutionSteps, ...question.remediation
    ]).join(" ");
    expect(content() + " " + questions).not.toMatch(/\b(?:IGNOU|BCA|MCS-207|MCS-023|semester|university|board)\b/i);
  });
});
