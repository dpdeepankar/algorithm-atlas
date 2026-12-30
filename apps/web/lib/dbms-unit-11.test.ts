import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "../../../content/courses/dbms/manifest.json";
import bank from "../../../content/courses/dbms/question-bank.json";
import { dbmsRegistry } from "./curriculum";

describe("DBMS Unit 11 database recovery and security", () => {
 const lessonDirectory=join(process.cwd(),"../../content/courses/dbms/lessons");
 const lessons=manifest.lessons.filter(lesson=>lesson.moduleId==="dbms-module-11");
 const unit=bank.units.find(entry=>entry.unit===11);
 const content=()=>lessons.map(lesson=>readFileSync(join(lessonDirectory,lesson.contentPath.split("/").at(-1)!),"utf8")).join("\n");
 it("publishes four sequential lessons with stable prerequisites",()=>{
  expect(manifest.modules).toHaveLength(16);
  expect(lessons).toHaveLength(4);
  expect(lessons.map(x=>x.sequence)).toEqual([51,52,53,54]);
  expect(new Set(lessons.map(x=>x.id)).size).toBe(4);
  expect(lessons.every(x=>x.status==="published")).toBe(true);
  expect(dbmsRegistry.lessons.filter(x=>x.status==="published")).toHaveLength(77);
  expect(lessons[0].prerequisiteLessonIds).toContain("dbms-lesson-u10-mvcc-isolation");
  for(let i=1;i<lessons.length;i++) expect(lessons[i].prerequisiteLessonIds).toContain(lessons[i-1].id);
 });
 it("covers recovery, checkpoint, buffer and security concepts",()=>{
  const s=content();
  for(const re of [/transaction failure/i,/system crash/i,/media failure/i,/atomicity/i,/durability/i,/write-ahead logging/i,/before.*log/i,/undo/i,/redo/i,/analysis/i,/compensation log record/i,/fuzzy checkpoint/i,/dirty page/i,/steal/i,/no-force/i,/backup/i,/RPO/i,/RTO/i,/authentication/i,/authorization/i,/least privilege/i,/audit trail/i,/integrity constraints/i]) expect(s).toMatch(re);
  expect(s).toMatch(/Exam answer/i); expect(s).toMatch(/Common mistakes/i);
 });
 it("provides eight original and three sourced questions with exact provenance",()=>{
  expect(unit?.questions).toHaveLength(11);
  expect(unit?.questions.filter(q=>q.origin==="curriculum-practice")).toHaveLength(8);
  const sourced=unit?.questions.filter(q=>q.origin==="current-pyq-derived")??[];
  expect(sourced.map(q=>q.id)).toEqual(["dbms-u11-pyq-2026-jun-q4b","dbms-u11-pyq-2026-jun-q5b","dbms-u11-pyq-2026-jun-q5c"]);
  expect(sourced.map(q=>q.sourceRefs[0]?.questionPart)).toEqual(["Q4(b)","Q5(b)","Q5(c)"]);
  expect(sourced.every(q=>q.sourceRefs[0]?.sourceId==="mcs207-2026-jun" && q.sourceRefs[0]?.officialUrl==="https://www.ignou.ac.in/viewFile/ldd/qpjune2026/MCS-207.pdf")).toBe(true);
  expect(new Set(unit?.questions.map(q=>q.id)).size).toBe(11);
  for(const q of unit?.questions??[]){
   expect(["curriculum-practice","current-pyq-derived"]).toContain(q.origin);
   if(q.origin==="curriculum-practice") expect(q.sourceRefs).toHaveLength(0);
   else expect(q.sourceRefs).toHaveLength(1);
   expect(q.marks).toBeGreaterThan(0); expect(q.prompt.length).toBeGreaterThan(40);
   expect(q.answerSummary.length).toBeGreaterThan(0); expect(q.solutionSteps.length).toBeGreaterThanOrEqual(5);
   expect(q.remediation.length).toBeGreaterThanOrEqual(2);
  }
 });
 it("keeps learner-facing content institution-neutral",()=>{
  const q=(unit?.questions??[]).flatMap(x=>[x.topic,x.prompt,x.answerSummary,...x.solutionSteps,...x.remediation]).join(" ");
  expect(content()+" "+q).not.toMatch(/\b(?:IGNOU|BCA|MCS-207|MCS-023|semester|university|board)\b/i);
 });
});
