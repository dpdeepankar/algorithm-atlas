import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "../../../content/courses/dbms/manifest.json";
import bank from "../../../content/courses/dbms/question-bank.json";
import pyqSources from "../../../content/courses/dbms/pyq-sources.json";
import { dbmsRegistry } from "./curriculum";

describe("DBMS Unit 1 curriculum", () => {
  const lessonDirectory = join(process.cwd(), "../../content/courses/dbms/lessons");

  it("publishes four complete lessons with valid prerequisite and route mappings", () => {
    expect(dbmsRegistry.course.slug).toBe("dbms");
    expect(dbmsRegistry.modules).toHaveLength(16);
    const publishedLessons = dbmsRegistry.lessons.filter((lesson) => lesson.status === "published");
    expect(publishedLessons).toHaveLength(77);
    expect(publishedLessons.every((lesson) => lesson.status === "published")).toBe(true);
    for (const lesson of publishedLessons) {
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
    const unitOneLessons = manifest.lessons.filter((lesson) => lesson.moduleId === "dbms-module-01");
    expect(unitOneLessons.map((lesson) => lesson.sequence)).toEqual([1, 2, 3, 4]);
    expect(unitOneLessons[0].prerequisiteLessonIds).toEqual([]);
    expect(unitOneLessons[1].prerequisiteLessonIds).toContain(unitOneLessons[0].id);
    expect(unitOneLessons[2].prerequisiteLessonIds).toContain(unitOneLessons[1].id);
    expect(unitOneLessons[3].prerequisiteLessonIds).toContain(unitOneLessons[2].id);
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

  it("maps all six Unit 2 topics to six complete lessons with valid prerequisites", () => {
    const unitTwo = manifest.modules.find((module) => module.id === "dbms-module-02");
    const lessons = manifest.lessons.filter((lesson) => lesson.moduleId === "dbms-module-02");
    expect(unitTwo?.topicLabels).toHaveLength(6);
    expect(lessons).toHaveLength(6);
    expect(lessons.map((lesson) => lesson.sequence)).toEqual([5, 6, 7, 8, 9, 10]);
    for (const lesson of lessons) {
      expect(lesson.status).toBe("published");
      expect(dbmsRegistry.getLessonRoute(lesson.id)).toContain("/learn/dbms/");
      for (const prerequisiteId of lesson.prerequisiteLessonIds) expect(dbmsRegistry.getLesson(prerequisiteId)).toBeDefined();
      const source = readFileSync(join(lessonDirectory, lesson.contentPath.split("/").at(-1)!), "utf8");
      expect(source.trim().split(/\s+/).length, lesson.id).toBeGreaterThan(350);
      expect(source).toMatch(/^## Start with/m);
      expect(source).toMatch(/^## Worked example 2/m);
      expect(source).toMatch(/^## Worked example 3/m);
      expect(source).toMatch(/^## Assumptions and limitations/m);
      expect(source).toMatch(/^## Common mistakes/m);
      expect(source).toMatch(/^## Independent practice with worked answers/m);
      expect(source).toMatch(/^## Takeaway/m);
    }
  });

  it("maps all five Unit 3 ER/EER topics to complete lessons with valid routes and prerequisites", () => {
    const unitThree = manifest.modules.find((module) => module.id === "dbms-module-03");
    const lessons = manifest.lessons.filter((lesson) => lesson.moduleId === "dbms-module-03");
    expect(unitThree?.topicLabels).toHaveLength(5);
    expect(lessons).toHaveLength(5);
    expect(lessons.map((lesson) => lesson.sequence)).toEqual([11, 12, 13, 14, 15]);
    for (const lesson of lessons) {
      expect(lesson.status).toBe("published");
      expect(dbmsRegistry.getLessonRoute(lesson.id)).toContain("/learn/dbms/");
      for (const prerequisiteId of lesson.prerequisiteLessonIds) expect(dbmsRegistry.getLesson(prerequisiteId)).toBeDefined();
      const source = readFileSync(join(lessonDirectory, lesson.contentPath.split("/").at(-1)!), "utf8");
      expect(source.trim().split(/\s+/).length, lesson.id).toBeGreaterThan(350);
      expect(source).toMatch(/^## Start with a real question/m);
      expect(source).toMatch(/^## What you will learn/m);
      expect(source).toMatch(/^## Worked example 1/m);
      expect(source).toMatch(/^## Worked example 2/m);
      expect(source).toMatch(/^## Worked example 3/m);
      expect(source).toMatch(/^## Assumptions and limitations/m);
      expect(source).toMatch(/^## Common mistakes/m);
      expect(source).toMatch(/^## Independent practice with worked answers/m);
      expect(source).toMatch(/^## Takeaway/m);
    }
  });

  it("maps all five Unit 4 file-organisation topics to complete lessons", () => {
    const unitFour = manifest.modules.find((module) => module.id === "dbms-module-04");
    const lessons = manifest.lessons.filter((lesson) => lesson.moduleId === "dbms-module-04");
    expect(unitFour?.topicLabels).toHaveLength(5);
    expect(lessons).toHaveLength(5);
    expect(lessons.map((lesson) => lesson.sequence)).toEqual([16, 17, 18, 19, 20]);
    for (const lesson of lessons) {
      expect(lesson.status).toBe("published");
      expect(dbmsRegistry.getLessonRoute(lesson.id)).toContain("/learn/dbms/");
      for (const prerequisiteId of lesson.prerequisiteLessonIds) expect(dbmsRegistry.getLesson(prerequisiteId)).toBeDefined();
      const source = readFileSync(join(lessonDirectory, lesson.contentPath.split("/").at(-1)!), "utf8");
      expect(source.trim().split(/\s+/).length, lesson.id).toBeGreaterThan(350);
      expect(source).toMatch(/^## Start with a real question/m);
      expect(source).toMatch(/^## What you will learn/m);
      expect(source).toMatch(/^## Worked example 1/m);
      expect(source).toMatch(/^## Worked example 2/m);
      expect(source).toMatch(/^## Worked example 3/m);
      expect(source).toMatch(/^## Assumptions and limitations/m);
      expect(source).toMatch(/^## Common mistakes/m);
      expect(source).toMatch(/^## Independent practice with worked answers/m);
      expect(source).toMatch(/^## Takeaway/m);
    }
  });

  it("provides eight complete Unit 4 file-organisation questions with honest provenance", () => {
    const unit = bank.units.find((entry) => entry.unit === 4);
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

  it("preserves eight original Unit 3 questions with honest provenance", () => {
    const unit = bank.units.find((entry) => entry.unit === 3);
    const originalQuestions = unit?.questions.filter((question) => question.origin === "curriculum-practice") ?? [];
    expect(originalQuestions).toHaveLength(8);
    const ids = unit?.questions.map((question) => question.id) ?? [];
    expect(new Set(ids).size).toBe(ids.length);
    for (const question of originalQuestions) {
      expect(question.sourceRefs).toHaveLength(0);
      expect(question.marks).toBeGreaterThan(0);
      expect(question.prompt.length).toBeGreaterThan(40);
      expect(question.answerSummary.length).toBeGreaterThan(0);
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(5);
      expect(question.remediation.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("provides three fully solved current-code MCS-207-derived Unit 3 exercises with exact provenance", () => {
    const unit = bank.units.find((entry) => entry.unit === 3);
    const derived = unit?.questions.filter((question) => question.origin === "current-pyq-derived") ?? [];
    expect(derived).toHaveLength(3);
    expect(derived.map((question) => question.sourceRefs[0]?.questionPart)).toEqual(["Q1(f)", "Q1(a)(i–vi)", "Q1(a)(i–vi)"]);
    expect(new Set(derived.map((question) => question.sourceRefs[0]?.sourceId)).size).toBe(3);
    for (const question of derived) {
      expect(question.sourceRefs).toHaveLength(1);
      expect(question.sourceRefs[0].paperCode).toBe("MCS-207");
      expect(question.sourceRefs[0].officialUrl).toMatch(/^https:\/\//);
      expect(question.prompt.length).toBeGreaterThan(80);
      expect(question.answerSummary.length).toBeGreaterThan(0);
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(8);
      expect(question.remediation.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("provides eight complete Unit 2 questions with honest provenance", () => {
    const unit = bank.units.find((entry) => entry.unit === 2);
    expect(unit?.questions).toHaveLength(8);
    for (const question of unit?.questions ?? []) {
      expect(question.origin).toBe("curriculum-practice");
      expect(question.sourceRefs).toHaveLength(0);
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(5);
      expect(question.remediation.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("provides eight complete Unit 1 questions with honest provenance", () => {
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

  it("maps all six Unit 5 normalization topics to complete lessons with valid prerequisites", () => {
    const unitFive = manifest.modules.find((module) => module.id === "dbms-module-05");
    const lessons = manifest.lessons.filter((lesson) => lesson.moduleId === "dbms-module-05");
    expect(unitFive?.topicLabels).toHaveLength(6);
    expect(lessons).toHaveLength(6);
    expect(lessons.map((lesson) => lesson.sequence)).toEqual([21, 22, 23, 24, 25, 26]);
    for (const lesson of lessons) {
      expect(lesson.status).toBe("published");
      expect(dbmsRegistry.getLessonRoute(lesson.id)).toContain("/learn/dbms/");
      for (const prerequisiteId of lesson.prerequisiteLessonIds) expect(dbmsRegistry.getLesson(prerequisiteId)).toBeDefined();
      const source = readFileSync(join(lessonDirectory, lesson.contentPath.split("/").at(-1)!), "utf8");
      expect(source.trim().split(/\s+/).length, lesson.id).toBeGreaterThan(350);
      expect(source).toMatch(/^## Start with/m);
      expect(source).toMatch(/^## Worked example 1/m);
      expect(source).toMatch(/^## Assumptions and limitations/m);
      expect(source).toMatch(/^## Common mistakes/m);
      expect(source).toMatch(/^## Independent practice with worked answers/m);
      expect(source).toMatch(/^## Takeaway/m);
    }
  });

  it("preserves eight original Unit 5 normalization questions with honest provenance", () => {
    const unit = bank.units.find((entry) => entry.unit === 5);
    const original = unit?.questions.filter((question) => question.origin === "curriculum-practice") ?? [];
    expect(original).toHaveLength(8);
    for (const question of original) {
      expect(question.sourceRefs).toHaveLength(0);
      expect(question.marks).toBeGreaterThan(0);
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(5);
      expect(question.remediation.length).toBeGreaterThanOrEqual(2);
    }
  });
  
  it("provides five fully solved current-code MCS-207-derived Unit 5 normalization exercises with exact provenance", () => {
    const unit = bank.units.find((entry) => entry.unit === 5);
    const derived = unit?.questions.filter((question) => question.origin === "current-pyq-derived") ?? [];
    expect(derived).toHaveLength(5);
    expect(derived.map((question) => question.sourceRefs[0]?.questionPart)).toEqual([
      "Q1(b)", "Q3(a)", "Q1(c)", "Q2(a)", "Q2(b)",
    ]);
    expect(new Set(derived.map((question) => question.sourceRefs[0]?.sourceId)).size).toBe(4);
    expect(derived.filter((question) => question.sourceRefs[0]?.sourceId === "mcs207-2026-jun")).toHaveLength(2);
    for (const question of derived) {
      expect(question.sourceRefs).toHaveLength(1);
      expect(question.sourceRefs[0].paperCode).toBe("MCS-207");
      expect(question.sourceRefs[0].officialUrl.startsWith("https://")).toBe(true);
      expect(question.prompt.length).toBeGreaterThan(80);
      expect(question.answerSummary.length).toBeGreaterThan(0);
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(6);
      expect(question.remediation.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("passes the DBMS course-wide lesson, question-bank and PYQ provenance integrity audit", () => {
    const published = manifest.lessons.filter((lesson) => lesson.status === "published");
    expect(manifest.modules).toHaveLength(16);
    expect(published).toHaveLength(77);
    expect(published.map((lesson) => lesson.sequence)).toEqual(Array.from({ length: 77 }, (_, index) => index + 1));

    const questions = bank.units.flatMap((unit) => unit.questions.map((question) => ({ ...question, unit: unit.unit })));
    expect(bank.units.map((unit) => unit.questions.length)).toEqual([8, 8, 11, 8, 13, 8, 12, 10, 10, 12, 11, 8, 8, 13, 10, 12]);
    expect(questions).toHaveLength(162);
    expect(questions.filter((question) => question.origin === "curriculum-practice")).toHaveLength(128);
    const derived = questions.filter((question) => question.origin === "current-pyq-derived");
    expect(derived).toHaveLength(34);
    expect(new Set(questions.map((question) => question.id)).size).toBe(162);

    const sourceParts: string[] = [];
    for (const question of derived) {
      expect(question.sourceRefs).toHaveLength(1);
      const source = question.sourceRefs[0];
      const catalogue = pyqSources.papers.find((paper) => paper.id === source.sourceId);
      expect(catalogue, question.id).toBeDefined();
      expect(source.paperCode).toBe("MCS-207");
      expect(source.paperCode).toBe(catalogue?.paperCode);
      expect(source.session).toBe(catalogue?.session);
      expect(source.programme).toBe(catalogue?.programme);
      expect(source.officialUrl).toBe(catalogue?.officialUrl);
      expect(source.sourceMarks).toBeGreaterThan(0);
      expect(source.sourceId).toMatch(/^mcs207-/);
      expect(question.solutionSteps.length).toBeGreaterThanOrEqual(6);
      expect(question.remediation.length).toBeGreaterThanOrEqual(2);
      sourceParts.push(source.sourceId + ":" + source.questionPart);
    }
    expect(new Set(sourceParts).size).toBe(34);
    expect(derived.filter((question) => question.unit === 16)).toHaveLength(4);
  });
});
