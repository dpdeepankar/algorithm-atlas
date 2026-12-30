import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "../../../content/courses/dbms/manifest.json";
import bank from "../../../content/courses/dbms/question-bank.json";
import { dbmsRegistry } from "./curriculum";

describe("DBMS Unit 8 complex queries", () => {
  const lessonDirectory = join(process.cwd(), "../../content/courses/dbms/lessons");
  const lessons = manifest.lessons.filter((lesson) => lesson.moduleId === "dbms-module-08");
  const unit = bank.units.find((entry) => entry.unit === 8);
  const lessonText = () => lessons.map((lesson) =>
    readFileSync(join(lessonDirectory, lesson.contentPath.split("/").at(-1)!), "utf8"),
  ).join("\n");

  it("publishes four sequential lessons with stable routes and prerequisites", () => {
    expect(lessons).toHaveLength(4);
    expect(lessons.map((lesson) => lesson.sequence)).toEqual([36, 37, 38, 39]);
    expect(new Set(lessons.map((lesson) => lesson.id)).size).toBe(4);
    expect(lessons.every((lesson) => lesson.status === "published")).toBe(true);
    expect(dbmsRegistry.lessons.filter((lesson) => lesson.status === "published")).toHaveLength(77);
    expect(dbmsRegistry.lessons.filter((lesson) => lesson.moduleId === "dbms-module-08" && lesson.status === "published")).toHaveLength(4);
    expect(lessons.every((lesson) => lesson.contentPath.startsWith("courses/dbms/lessons/"))).toBe(true);
    expect(lessons[0].prerequisiteLessonIds).toContain("dbms-lesson-u07-aggregates");
    for (let index = 1; index < lessons.length; index += 1) {
      expect(lessons[index].prerequisiteLessonIds).toContain(lessons[index - 1].id);
    }
  });

  it("covers join variants, outer-row preservation, subqueries and database objects", () => {
    const text = lessonText();
    for (const topic of [
      /equi join/i, /theta join/i, /natural join/i, /self join/i,
      /LEFT JOIN/i, /FULL OUTER JOIN/i, /ON versus WHERE/i,
      /correlated subquery/i, /NOT EXISTS/i, /NOT IN/i,
      /ANY/i, /ALL/i, /CREATE VIEW/i, /materialized view/i,
      /CREATE INDEX/i, /CREATE SEQUENCE/i, /synonym/i,
      /NULL/i, /optimizer/i, /execution plan/i,
    ]) expect(text).toMatch(topic);
    expect(text).toMatch(/Exam answer/i);
    expect(text).toMatch(/Common mistakes/i);
  });

  it("preserves eight original questions and adds three fully sourced current-code exercises", () => {
    expect(unit?.questions).toHaveLength(11);
    const original = unit?.questions.filter((question) => question.origin === "curriculum-practice") ?? [];
    const derived = unit?.questions.filter((question) => question.origin === "current-pyq-derived") ?? [];
    expect(original).toHaveLength(8);
    expect(derived).toHaveLength(3);
    expect(new Set(unit?.questions.map((question) => question.id)).size).toBe(11);
    for (const question of original) {
      expect(question.sourceRefs).toHaveLength(0);
      expect(question.marks).toBeGreaterThan(0);
      expect(question.prompt.length).toBeGreaterThan(40);
      expect(question.answerSummary.length).toBeGreaterThan(0);
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(5);
      expect(question.remediation.length).toBeGreaterThanOrEqual(2);
    }
    for (const question of derived) {
      expect(question.sourceRefs).toHaveLength(1);
      expect(question.sourceRefs[0].sourceId).toMatch(/^mcs207-/);
      expect(question.sourceRefs[0].officialUrl).toMatch(/^https:\/\//);
      expect(question.sourceRefs[0].questionPart.length).toBeGreaterThan(0);
      expect(question.sourceRefs[0].sourceMarks).toBeGreaterThan(0);
    }
    expect(derived.map((question) => question.id)).toEqual([
      "dbms-u08-pyq-2024-dec-q3c",
      "dbms-u08-pyq-2025-jun-q5f",
      "dbms-u08-pyq-2026-jun-q3a",
    ]);
  });

  it("keeps Unit 8 learner-facing content institution-neutral", () => {
    const questions = (unit?.questions ?? []).flatMap((question) => [
      question.topic, question.prompt, question.answerSummary,
      ...question.solutionSteps, ...question.remediation,
    ]).join(" ");
    expect(lessonText() + questions).not.toMatch(/\b(?:IGNOU|BCA|MCS-207|MCS-023|semester|university|board)\b/i);
  });
});
