import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "../../../content/courses/dbms/manifest.json";
import bank from "../../../content/courses/dbms/question-bank.json";
import { dbmsRegistry } from "./curriculum";

describe("DBMS Unit 7 SQL fundamentals", () => {
  const lessonDirectory = join(process.cwd(), "../../content/courses/dbms/lessons");
  const lessons = manifest.lessons.filter((lesson) => lesson.moduleId === "dbms-module-07");
  const unit = bank.units.find((entry) => entry.unit === 7);

  it("publishes five sequential lessons with stable routes and prerequisites", () => {
    expect(lessons).toHaveLength(5);
    expect(lessons.map((lesson) => lesson.sequence)).toEqual([31, 32, 33, 34, 35]);
    expect(new Set(lessons.map((lesson) => lesson.id)).size).toBe(5);
    expect(lessons.every((lesson) => lesson.status === "published")).toBe(true);
    expect(dbmsRegistry.lessons.filter((lesson) => lesson.status === "published")).toHaveLength(77);
    expect(dbmsRegistry.lessons.filter((lesson) => lesson.moduleId === "dbms-module-07" && lesson.status === "published")).toHaveLength(5);
    expect(lessons.every((lesson) => lesson.contentPath.startsWith("courses/dbms/lessons/"))).toBe(true);
    expect(lessons[0].prerequisiteLessonIds).toContain("dbms-lesson-u06-other");
    for (let index = 1; index < lessons.length; index += 1) {
      expect(lessons[index].prerequisiteLessonIds).toContain(lessons[index - 1].id);
    }
  });

  it("covers environment, DDL, DML, DCL and grouped aggregation", () => {
    const text = lessons.map((lesson) =>
      readFileSync(join(lessonDirectory, lesson.contentPath.split("/").at(-1)!), "utf8"),
    ).join("\n");
    for (const topic of [
      /schema/i, /DECIMAL/i, /NULL/i, /CREATE TABLE/i, /FOREIGN KEY/i,
      /INSERT INTO/i, /UPDATE/i, /DELETE FROM/i, /SELECT/i,
      /GRANT/i, /REVOKE/i, /least privilege/i, /COUNT\(\*\)/i,
      /GROUP BY/i, /HAVING/i, /three-valued logic/i,
    ]) expect(text).toMatch(topic);
    expect(text).toMatch(/Worked example 1/i);
    expect(text).toMatch(/Worked example 2/i);
    expect(text).toMatch(/Worked example 3/i);
  });

  it("preserves eight original questions and adds four fully sourced current-code exercises", () => {
    expect(unit?.questions).toHaveLength(12);
    const original = unit?.questions.filter((question) => question.origin === "curriculum-practice") ?? [];
    const derived = unit?.questions.filter((question) => question.origin === "current-pyq-derived") ?? [];
    expect(original).toHaveLength(8);
    expect(derived).toHaveLength(4);
    expect(new Set(unit?.questions.map((question) => question.id)).size).toBe(12);
    for (const question of original) expect(question.sourceRefs).toHaveLength(0);
    for (const question of unit?.questions ?? []) {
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
    }
  });

  it("keeps Unit 7 learner-facing content institution-neutral", () => {
    const text = lessons.map((lesson) =>
      readFileSync(join(lessonDirectory, lesson.contentPath.split("/").at(-1)!), "utf8"),
    ).join(" ");
    const questions = (unit?.questions ?? []).flatMap((question) => [
      question.topic, question.prompt, question.answerSummary,
      ...question.solutionSteps, ...question.remediation,
    ]).join(" ");
    expect(text + questions).not.toMatch(/\b(?:IGNOU|BCA|MCS-207|MCS-023|semester|university|board)\b/i);
  });
});
