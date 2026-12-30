import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "../../../content/courses/dbms/manifest.json";
import bank from "../../../content/courses/dbms/question-bank.json";
import { dbmsRegistry } from "./curriculum";

describe("DBMS Unit 14 data warehousing and data mining", () => {
 const lessonDirectory=join(process.cwd(),"../../content/courses/dbms/lessons");
 const lessons=manifest.lessons.filter(lesson=>lesson.moduleId==="dbms-module-14");
 const unit=bank.units.find(entry=>entry.unit===14);
 const content=()=>lessons.map(lesson=>readFileSync(join(lessonDirectory,lesson.contentPath.split("/").at(-1)!),"utf8")).join("\n");
 it("publishes five sequential lessons with stable prerequisites",()=>{
  expect(manifest.modules).toHaveLength(16);
  expect(lessons).toHaveLength(5);
  expect(lessons.map(x=>x.sequence)).toEqual([63,64,65,66,67]);
  expect(new Set(lessons.map(x=>x.id)).size).toBe(5);
  expect(lessons.every(x=>x.status==="published")).toBe(true);
  expect(dbmsRegistry.lessons.filter(x=>x.status==="published")).toHaveLength(77);
  expect(lessons[0].prerequisiteLessonIds).toContain("dbms-lesson-u13-compare-oodb-or-db");
  for(let i=1;i<lessons.length;i++) expect(lessons[i].prerequisiteLessonIds).toContain(lessons[i-1].id);
 });
 it("covers warehouse architecture, dimensional modelling, OLAP and mining algorithms",()=>{
  const s=content();
  for(const re of [/subject-oriented/i,/integrated/i,/time-variant/i,/non-volatile/i,/OLTP/i,/OLAP/i,/metadata/i,/staging/i,/ETL/i,/ELT/i,/idempotent/i,/watermark/i,/fact table/i,/dimension table/i,/grain/i,/star schema/i,/snowflake schema/i,/roll-up/i,/drill-down/i,/slice/i,/dice/i,/pivot/i,/KNN/i,/Euclidean distance/i,/decision tree/i,/information gain/i,/clustering/i,/K-means/i,/association rule/i,/support/i,/confidence/i,/lift/i,/Apriori/i,/privacy/i]) expect(s).toMatch(re);
  expect(s).toMatch(/Worked example 1/i); expect(s).toMatch(/Worked example 2/i);
  expect(s).toMatch(/Exam answer/i); expect(s).toMatch(/Common mistakes/i);
 });
 it("provides eight original and five sourced questions with exact provenance",()=>{
  expect(unit?.questions).toHaveLength(13);
  const original=unit?.questions.filter(q=>q.origin==="curriculum-practice")??[];
  const sourced=unit?.questions.filter(q=>q.origin==="current-pyq-derived")??[];
  expect(original).toHaveLength(8);
  expect(sourced.map(q=>q.id)).toEqual(["dbms-u14-pyq-2024-dec-q5b","dbms-u14-pyq-2024-dec-q5d","dbms-u14-pyq-2025-jun-q5c","dbms-u14-pyq-2025-jun-q5d","dbms-u14-pyq-2026-jun-q5d"]);
  expect(sourced.map(q=>q.sourceRefs[0]?.questionPart)).toEqual(["Q5(b)","Q5(d)","Q5(c)","Q5(d)","Q5(d)"]);
  expect(sourced.every(q=>q.sourceRefs.length===1 && q.sourceRefs[0].paperCode==="MCS-207" && q.sourceRefs[0].officialUrl.startsWith("https://"))).toBe(true);
  expect(new Set(unit?.questions.map(q=>q.id)).size).toBe(13);
  for(const q of unit?.questions??[]){
   expect(["curriculum-practice","current-pyq-derived"]).toContain(q.origin);
   if(q.origin==="curriculum-practice") expect(q.sourceRefs).toHaveLength(0);
   else expect(q.sourceRefs).toHaveLength(1);
   expect(q.marks).toBeGreaterThan(0); expect(q.prompt.length).toBeGreaterThan(40);
   expect(q.answerSummary.length).toBeGreaterThan(0); expect(q.solutionSteps.length).toBeGreaterThanOrEqual(7);
   expect(q.remediation.length).toBeGreaterThanOrEqual(2);
  }
 });
 it("keeps learner-facing content institution-neutral",()=>{
  const q=(unit?.questions??[]).flatMap(x=>[x.topic,x.prompt,x.answerSummary,...x.solutionSteps,...x.remediation]).join(" ");
  expect(content()+" "+q).not.toMatch(/\b(?:IGNOU|BCA|MCS-207|MCS-023|semester|university|board)\b/i);
 });
});
