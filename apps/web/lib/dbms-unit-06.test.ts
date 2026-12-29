import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "../../../content/courses/dbms/manifest.json";
import bank from "../../../content/courses/dbms/question-bank.json";
import { dbmsRegistry } from "./curriculum";

describe("DBMS Unit 6 higher normal forms", () => {
  const lessonDirectory = join(process.cwd(), "../../content/courses/dbms/lessons");
  const lessons = manifest.lessons.filter((lesson) => lesson.moduleId === "dbms-module-06");

  it("maps all four higher-normal-form topics to complete published lessons", () => {
    const unitModule = manifest.modules.find((entry) => entry.id === "dbms-module-06");
    expect(unitModule?.topicLabels).toHaveLength(4);
    expect(lessons).toHaveLength(4);
    expect(lessons.map((lesson) => lesson.sequence)).toEqual([27, 28, 29, 30]);
    expect(dbmsRegistry.modules).toHaveLength(16);
    expect(dbmsRegistry.lessons.filter((lesson) => lesson.status === "published")).toHaveLength(77);

    for (const lesson of lessons) {
      expect(lesson.status).toBe("published");
      expect(dbmsRegistry.getLessonRoute(lesson.id)).toContain("/learn/dbms/");
      for (const prerequisiteId of lesson.prerequisiteLessonIds) {
        expect(dbmsRegistry.getLesson(prerequisiteId)).toBeDefined();
      }
      const source = readFileSync(join(lessonDirectory, lesson.contentPath.split("/").at(-1)!), "utf8");
      expect(source.trim().split(/\s+/).length, lesson.id).toBeGreaterThan(350);
      expect(source).toMatch(/^## Worked example 1/m);
      expect(source).toMatch(/^## Worked example 2/m);
      expect(source).toMatch(/^## Worked example 3/m);
      expect(source).toMatch(/^## Assumptions/m);
      expect(source).toMatch(/^## Common mistakes/m);
      expect(source).toMatch(/^## Exam answer structure/m);
      expect(source).toMatch(/^## (?:Recap|Takeaway)/m);
    }
  });

  it("teaches the full dependency chain from MVD through 4NF, 5NF, 6NF and DKNF", () => {
    const text = lessons.map((lesson) =>
      readFileSync(join(lessonDirectory, lesson.contentPath.split("/").at(-1)!), "utf8"),
    ).join("\n");
    expect(text).toMatch(/tuple-swapping/i);
    expect(text).toMatch(/Fourth Normal Form/);
    expect(text).toMatch(/join dependenc/i);
    expect(text).toMatch(/Fifth Normal Form/);
    expect(text).toMatch(/Sixth Normal Form/);
    expect(text).toMatch(/Domain-Key Normal Form/);
    expect(text).toMatch(/spurious tuple/i);
    expect(text).toMatch(/temporal/i);
  });

  it("provides eight complete Unit 6 questions with honest curriculum provenance", () => {
    const unit = bank.units.find((entry) => entry.unit === 6);
    expect(unit?.questions).toHaveLength(8);
    const ids = unit?.questions.map((question) => question.id) ?? [];
    expect(new Set(ids).size).toBe(8);
    for (const question of unit?.questions ?? []) {
      expect(question.origin).toBe("curriculum-practice");
      expect(question.sourceRefs).toHaveLength(0);
      expect(question.marks).toBeGreaterThan(0);
      expect(question.prompt.length).toBeGreaterThan(40);
      expect(question.answerSummary.length).toBeGreaterThan(0);
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(5);
      expect(question.remediation.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("keeps learner-facing Unit 6 content institution-neutral", () => {
    const lessonText = lessons.map((lesson) =>
      readFileSync(join(lessonDirectory, lesson.contentPath.split("/").at(-1)!), "utf8"),
    ).join(" ");
    const unit = bank.units.find((entry) => entry.unit === 6);
    const questionText = (unit?.questions ?? []).flatMap((question) => [
      question.topic, question.prompt, question.answerSummary, ...question.solutionSteps, ...question.remediation,
    ]).join(" ");
    expect(lessonText + questionText).not.toMatch(/\b(?:IGNOU|BCA|MCS-207|MCS-023|semester|university|board)\b/i);
  });
});
