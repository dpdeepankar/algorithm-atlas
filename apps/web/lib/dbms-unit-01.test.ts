import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "../../../content/courses/dbms/manifest.json";
import bank from "../../../content/courses/dbms/question-bank.json";
import { dbmsRegistry } from "./curriculum";

describe("DBMS Unit 1 curriculum", () => {
  const lessonDirectory = join(process.cwd(), "../../content/courses/dbms/lessons");

  it("publishes four complete lessons with valid prerequisite and route mappings", () => {
    expect(dbmsRegistry.course.slug).toBe("dbms");
    expect(dbmsRegistry.modules).toHaveLength(2);
    expect(dbmsRegistry.lessons).toHaveLength(10);
    expect(dbmsRegistry.lessons.every((lesson) => lesson.status === "published")).toBe(true);
    for (const lesson of dbmsRegistry.lessons) {
      for (const prerequisiteId of lesson.prerequisiteLessonIds) {
        expect(dbmsRegistry.getLesson(prerequisiteId)).toBeDefined();
      }
      expect(dbmsRegistry.getLessonRoute(lesson.id)).toContain("/learn/dbms/");
    }
    expect(dbmsRegistry.getLessonRoute("dbms-lesson-u01-file-systems")).toBe(
      "/learn/dbms/unit-01-database-management-system-introduction/why-databases-exist",
    );
  });

  it("maps all Unit 1 planned topics to the four published lessons", () => {
    expect(manifest.modules[0].topicLabels).toHaveLength(4);
    expect(manifest.lessons.map((lesson) => lesson.sequence)).toEqual([1, 2, 3, 4]);
    expect(manifest.lessons[0].prerequisiteLessonIds).toEqual([]);
    expect(manifest.lessons[1].prerequisiteLessonIds).toContain(manifest.lessons[0].id);
    expect(manifest.lessons[2].prerequisiteLessonIds).toContain(manifest.lessons[1].id);
    expect(manifest.lessons[3].prerequisiteLessonIds).toContain(manifest.lessons[2].id);
  });

  it("requires beginner-first teaching, three worked examples and five solved practice checks", () => {
    for (const lesson of manifest.lessons.filter((entry) => entry.moduleId === "dbms-module-01")) {
      const source = readFileSync(join(lessonDirectory, lesson.contentPath.split("/").at(-1)!), "utf8");
      expect(source.trim().split(/\s+/).length, lesson.id).toBeGreaterThan(1200);
      expect(source).toMatch(/^## Start with a real question/m);
      expect(source).toMatch(/^## What you will learn/m);
      expect(source).toMatch(/^## Worked example 1/m);
      expect(source).toMatch(/^## Worked example 2/m);
      expect(source).toMatch(/^## Worked example 3/m);
      expect(source).toMatch(/^## Assumptions and limitations/m);
      expect(source).toMatch(/^## Common mistakes/m);
      expect(source).toMatch(/^## Independent practice with worked answers/m);
      expect(source).toMatch(/^## Quick recap/m);
      expect(source).toMatch(/^## Takeaway/m);
      expect((source.match(/^\*\*[1-5]\./gm) ?? []).length).toBeGreaterThanOrEqual(5);
    }
  });

  it("maps all six Unit 2 topics to six complete lessons with valid prerequisites", () => {\n    const unitTwo = manifest.modules.find((module) => module.id === "dbms-module-02");\n    const lessons = manifest.lessons.filter((lesson) => lesson.moduleId === "dbms-module-02");\n    expect(unitTwo?.topicLabels).toHaveLength(6);\n    expect(lessons).toHaveLength(6);\n    expect(lessons.map((lesson) => lesson.sequence)).toEqual([5, 6, 7, 8, 9, 10]);\n    for (const lesson of lessons) {\n      expect(lesson.status).toBe("published");\n      expect(dbmsRegistry.getLessonRoute(lesson.id)).toContain("/learn/dbms/");\n      for (const prerequisiteId of lesson.prerequisiteLessonIds) expect(dbmsRegistry.getLesson(prerequisiteId)).toBeDefined();\n      const source = readFileSync(join(lessonDirectory, lesson.contentPath.split("/").at(-1)!), "utf8");\n      expect(source.trim().split(/\\s+/).length, lesson.id).toBeGreaterThan(350);\n      expect(source).toMatch(/^## Start with/m);\n      expect(source).toMatch(/^## Worked example 2/m);\n      expect(source).toMatch(/^## Worked example 3/m);\n      expect(source).toMatch(/^## Assumptions and limitations/m);\n      expect(source).toMatch(/^## Common mistakes/m);\n      expect(source).toMatch(/^## Independent practice with worked answers/m);\n      expect(source).toMatch(/^## Takeaway/m);\n    }\n  });\n\n  it("provides eight complete Unit 2 questions with honest provenance", () => {\n    const unit = bank.units.find((entry) => entry.unit === 2);\n    expect(unit?.questions).toHaveLength(8);\n    for (const question of unit?.questions ?? []) {\n      expect(question.origin).toBe("curriculum-practice");\n      expect(question.sourceRefs).toHaveLength(0);\n      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(5);\n      expect(question.remediation.length).toBeGreaterThanOrEqual(2);\n    }\n  });\n\n  it("provides eight complete Unit 1 questions with honest provenance", () => {
    const unit = bank.units.find((entry) => entry.unit === 1);
    expect(unit?.questions).toHaveLength(8);
    const ids = unit?.questions.map((question) => question.id) ?? [];
    expect(new Set(ids).size).toBe(ids.length);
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

  it("keeps learner-facing Unit 1 content free of institution and source-syllabus identity", () => {
    const lessonText = manifest.lessons.map((lesson) =>
      readFileSync(join(lessonDirectory, lesson.contentPath.split("/").at(-1)!), "utf8"),
    ).join(" ");
    const questionText = bank.units.flatMap((unit) => unit.questions.flatMap((question) => [
      unit.title, question.topic, question.prompt, question.answerSummary, ...question.solutionSteps, ...question.remediation,
    ])).join(" ");
    expect(lessonText + questionText).not.toMatch(/\b(?:IGNOU|BCA|MCS-207|MCS-023|semester|university|board)\b/i);
  });
});
