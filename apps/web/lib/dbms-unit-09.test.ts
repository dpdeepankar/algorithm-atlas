import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "../../../content/courses/dbms/manifest.json";
import bank from "../../../content/courses/dbms/question-bank.json";
import { dbmsRegistry } from "./curriculum";

describe("DBMS Unit 9 advanced SQL", () => {
 const lessonDirectory = join(process.cwd(), "../../content/courses/dbms/lessons");
 const lessons = manifest.lessons.filter((lesson) => lesson.moduleId === "dbms-module-09");
 const unit = bank.units.find((entry) => entry.unit === 9);
 const lessonText = () => lessons.map((lesson) => readFileSync(join(lessonDirectory, lesson.contentPath.split("/").at(-1)!), "utf8")).join("\n");
 it("publishes four sequential lessons with stable routes and prerequisites", () => {
  expect(manifest.modules).toHaveLength(16);
  expect(lessons).toHaveLength(4);
  expect(lessons.map((lesson) => lesson.sequence)).toEqual([40, 41, 42, 43]);
  expect(new Set(lessons.map((lesson) => lesson.id)).size).toBe(4);
  expect(lessons.every((lesson) => lesson.status === "published")).toBe(true);
  expect(dbmsRegistry.lessons.filter((lesson) => lesson.status === "published")).toHaveLength(77);
  expect(dbmsRegistry.lessons.filter((lesson) => lesson.moduleId === "dbms-module-09" && lesson.status === "published")).toHaveLength(4);
  expect(lessons[0].prerequisiteLessonIds).toContain("dbms-lesson-u08-objects");
  for (let i=1;i<lessons.length;i++) expect(lessons[i].prerequisiteLessonIds).toContain(lessons[i-1].id);
 });
 it("covers the advanced SQL syllabus", () => {
  const s=lessonText();
  for (const re of [/CREATE ASSERTION/i,/WITH CHECK OPTION/i,/materialized view/i,/explicit cursor/i,/OPEN/i,/FETCH/i,/CLOSE/i,/BEFORE/i,/AFTER/i,/row-level/i,/statement-level/i,/stored procedure/i,/transaction/i,/embedded SQL/i,/host variable/i,/prepared statement/i,/dynamic SQL/i,/parameter binding/i,/allow-list/i,/SQL injection/i]) expect(s).toMatch(re);
  expect(s).toMatch(/Exam answer/i); expect(s).toMatch(/Common mistakes/i);
 });
 it("preserves eight original questions and adds two fully sourced current-code exercises", () => {
  expect(unit?.questions).toHaveLength(10);
  const original = unit?.questions.filter((q) => q.origin === "curriculum-practice") ?? [];
  const derived = unit?.questions.filter((q) => q.origin === "current-pyq-derived") ?? [];
  expect(original).toHaveLength(8);
  expect(derived).toHaveLength(2);
  expect(new Set(unit?.questions.map(q=>q.id)).size).toBe(10);
  for (const q of original) {
   expect(q.sourceRefs).toHaveLength(0);
   expect(q.marks).toBeGreaterThan(0); expect(q.prompt.length).toBeGreaterThan(40);
   expect(q.answerSummary.length).toBeGreaterThan(0); expect(q.solutionSteps.length).toBeGreaterThanOrEqual(5);
   expect(q.remediation.length).toBeGreaterThanOrEqual(2);
  }
  for (const q of derived) {
   expect(q.sourceRefs).toHaveLength(1);
   expect(q.sourceRefs[0].sourceId).toBe("mcs207-2026-jun");
   expect(q.sourceRefs[0].officialUrl).toMatch(/^https:\/\//);
   expect(q.sourceRefs[0].questionPart).toMatch(/^Q3\\(a\\)|^Q3\\(b\\)\\(i\\)$/);
   expect(q.sourceRefs[0].sourceMarks).toBeGreaterThan(0);
   expect(q.solutionSteps.length).toBeGreaterThanOrEqual(5);
   expect(q.remediation.length).toBeGreaterThanOrEqual(2);
  }
  expect(derived.map(q=>q.id)).toEqual(["dbms-u09-pyq-2026-jun-q3a","dbms-u09-pyq-2026-jun-q3bi"]);
 });
 it("keeps learner-facing content institution-neutral", () => {
  const q=(unit?.questions ?? []).flatMap(x=>[x.topic,x.prompt,x.answerSummary,...x.solutionSteps,...x.remediation]).join(" ");
  expect(lessonText()+" "+q).not.toMatch(/\b(?:IGNOU|BCA|MCS-207|MCS-023|semester|university|board)\b/i);
 });
});
