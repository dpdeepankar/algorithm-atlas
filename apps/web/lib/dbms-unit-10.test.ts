import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "../../../content/courses/dbms/manifest.json";
import bank from "../../../content/courses/dbms/question-bank.json";
import { dbmsRegistry } from "./curriculum";

describe("DBMS Unit 10 transaction management", () => {
 const lessonDirectory=join(process.cwd(),"../../content/courses/dbms/lessons");
 const lessons=manifest.lessons.filter(lesson=>lesson.moduleId==="dbms-module-10");
 const unit=bank.units.find(entry=>entry.unit===10);
 const content=()=>lessons.map(lesson=>readFileSync(join(lessonDirectory,lesson.contentPath.split("/").at(-1)!),"utf8")).join("\n");
 it("publishes seven sequential lessons with stable prerequisites",()=>{
  expect(manifest.modules).toHaveLength(16);
  expect(lessons).toHaveLength(7);
  expect(lessons.map(x=>x.sequence)).toEqual([44,45,46,47,48,49,50]);
  expect(new Set(lessons.map(x=>x.id)).size).toBe(7);
  expect(lessons.every(x=>x.status==="published")).toBe(true);
  expect(dbmsRegistry.lessons.filter(x=>x.status==="published")).toHaveLength(77);
  expect(lessons[0].prerequisiteLessonIds).toContain("dbms-lesson-u09-embedded-dynamic-sql");
  for(let i=1;i<lessons.length;i++) expect(lessons[i].prerequisiteLessonIds).toContain(lessons[i-1].id);
 });
 it("covers transaction theory and concurrency protocols",()=>{
  const s=content();
  for(const re of [/ACID/i,/partially committed/i,/dirty read/i,/lost update/i,/non-repeatable read/i,/phantom/i,/precedence graph/i,/conflict-serializable/i,/view serializability/i,/shared.*exclusive/i,/two-phase locking/i,/strict 2PL/i,/wait-for graph/i,/wait-die/i,/wound-wait/i,/optimistic concurrency/i,/validation phase/i,/timestamp ordering/i,/Thomas write rule/i,/MVCC/i,/READ COMMITTED/i,/REPEATABLE READ/i,/SERIALIZABLE/i,/SAVEPOINT/i,/autocommit/i,/write skew/i]) expect(s).toMatch(re);
  expect(s).toMatch(/Exam answer/i); expect(s).toMatch(/Common mistakes/i);
 });
 it("provides eight original and four sourced, fully worked questions",()=>{
  expect(unit?.questions).toHaveLength(12);
  expect(new Set(unit?.questions.map(q=>q.id)).size).toBe(12);
  const original=unit?.questions.filter(q=>q.origin==="curriculum-practice")??[];
  const sourced=unit?.questions.filter(q=>q.origin==="current-pyq-derived")??[];
  expect(original).toHaveLength(8);
  expect(sourced).toHaveLength(4);
  for(const q of original){
   expect(q.sourceRefs).toHaveLength(0);
   expect(q.marks).toBeGreaterThan(0); expect(q.prompt.length).toBeGreaterThan(40);
   expect(q.answerSummary.length).toBeGreaterThan(0); expect(q.solutionSteps.length).toBeGreaterThanOrEqual(5);
   expect(q.remediation.length).toBeGreaterThanOrEqual(2);
  }
  const expectedParts=["Q3(c)","Q4(a)","Q4(c)","Q5(a)"];
  expect(sourced.map(q=>q.sourceRefs[0].questionPart).sort()).toEqual(expectedParts.sort());
  for(const q of sourced){
   expect(q.sourceRefs).toHaveLength(1);
   expect(q.sourceRefs[0].sourceId).toBe("mcs207-2026-jun");
   expect(q.sourceRefs[0].paperCode).toBe("MCS-207");
   expect(q.sourceRefs[0].programme).toBe("PGDCA-NEW / MSCDSA");
   expect(q.sourceRefs[0].officialUrl).toBe("https://www.ignou.ac.in/viewFile/ldd/qpjune2026/MCS-207.pdf");
   expect(q.sourceRefs[0].sourceMarks).toBeGreaterThan(0);
   expect(q.prompt.length).toBeGreaterThan(40);
   expect(q.answerSummary.length).toBeGreaterThan(0);
   expect(q.solutionSteps.length).toBeGreaterThanOrEqual(5);
   expect(q.remediation.length).toBeGreaterThanOrEqual(2);
  }
 });
 it("keeps learner-facing content institution-neutral",()=>{
  const q=(unit?.questions??[]).flatMap(x=>[x.topic,x.prompt,x.answerSummary,...x.solutionSteps,...x.remediation]).join(" ");
  expect(content()+" "+q).not.toMatch(/\b(?:IGNOU|BCA|MCS-207|MCS-023|semester|university|board)\b/i);
 });
});
