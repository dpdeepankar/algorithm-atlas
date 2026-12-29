import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "../../../content/courses/dbms/manifest.json";
import bank from "../../../content/courses/dbms/question-bank.json";
import { dbmsRegistry } from "./curriculum";

describe("DBMS Unit 15 NoSQL databases", () => {
  const lessonDirectory = join(process.cwd(), "../../content/courses/dbms/lessons");
  const lessons = manifest.lessons.filter((lesson) => lesson.moduleId === "dbms-module-15");
  const unit = bank.units.find((entry) => entry.unit === 15);
  const content = () => lessons.map((lesson) => readFileSync(join(lessonDirectory, lesson.contentPath.split("/").at(-1)!), "utf8")).join("\n");

  it("publishes four sequential lessons with stable prerequisite chaining", () => {
    expect(manifest.modules).toHaveLength(15);
    expect(lessons).toHaveLength(4);
    expect(lessons.map((lesson) => lesson.sequence)).toEqual([68, 69, 70, 71]);
    expect(new Set(lessons.map((lesson) => lesson.id)).size).toBe(4);
    expect(lessons.every((lesson) => lesson.status === "published")).toBe(true);
    expect(dbmsRegistry.lessons.filter((lesson) => lesson.status === "published")).toHaveLength(71);
    expect(lessons[0].prerequisiteLessonIds).toContain("dbms-lesson-u14-clustering-association");
    for (let index = 1; index < lessons.length; index++) {
      expect(lessons[index].prerequisiteLessonIds).toContain(lessons[index - 1].id);
    }
  });

  it("covers four NoSQL families, workload trade-offs and safe data operations", () => {
    const source = content();
    for (const pattern of [
      /key-value/i, /document database/i, /wide-column/i, /graph database/i,
      /partition key/i, /clustering key/i, /traversal/i, /compare-and-set|CAS/i,
      /compound index/i, /schemaVersion/i, /time to live|TTL/i,
      /eventual consistency/i, /replication/i, /hot partition/i, /idempotent/i
    ]) expect(source).toMatch(pattern);
    expect(source).toMatch(/Worked example 1/i);
    expect(source).toMatch(/Worked example 2/i);
    expect(source).toMatch(/Exam answer structure/i);
    expect(source).toMatch(/failure|failure modes/i);
  });

  it("provides eight complete original curriculum-practice questions", () => {
    expect(unit?.questions).toHaveLength(8);
    expect(new Set(unit?.questions.map((question) => question.id)).size).toBe(8);
    for (const question of unit?.questions ?? []) {
      expect(question.origin).toBe("curriculum-practice");
      expect(question.sourceRefs).toHaveLength(0);
      expect(question.marks).toBeGreaterThan(0);
      expect(question.prompt.length).toBeGreaterThan(40);
      expect(question.answerSummary.length).toBeGreaterThan(0);
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(6);
      expect(question.remediation.length).toBeGreaterThanOrEqual(2);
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
