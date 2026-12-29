import { describe, expect, it } from "vitest";
import paper from "../../../content/courses/dbms/practice-papers/paper-02.json";

describe("DBMS full practice paper 2", () => {
  it("matches the 180-minute, 100-mark structure", () => {
    expect(paper.durationMinutes).toBe(180);
    expect(paper.totalMarks).toBe(100);
    expect(paper.sections).toHaveLength(5);
    expect(paper.sections[0].compulsory).toBe(true);
    expect(paper.sections[0].marks).toBe(40);
    expect(paper.sections[0].parts).toHaveLength(8);
    expect(paper.sections.slice(1).map(s=>s.number)).toEqual([2,3,4,5]);
    expect(paper.sections.slice(1).every(s=>!s.compulsory && s.marks===20 && s.parts.length===4)).toBe(true);
  });
  it("has 24 unique worked sub-questions with marking guidance", () => {
    const parts=paper.sections.flatMap(s=>s.parts);
    expect(parts).toHaveLength(24);
    expect(new Set(parts.map(p=>p.id)).size).toBe(24);
    for(const part of parts){expect(part.prompt.length).toBeGreaterThan(45);expect(part.answer.length).toBeGreaterThan(80);expect(part.marking.length).toBeGreaterThanOrEqual(3);expect(part.marks).toBe(5);}
    expect(paper.markingGuidance.length).toBeGreaterThanOrEqual(5);
  });
  it("is original practice and institution-neutral", () => {
    expect(paper.origin).toBe("generated-curriculum-practice");
    expect(paper.authenticity).toMatch(/not an authentic past paper/i);
    expect(JSON.stringify(paper)).not.toMatch(/\b(IGNOU|BCA|semester|degree|board)\b/i);
  });
  it("covers query processing, normalisation, concurrency and modern data systems", () => {
    const topics=paper.sections.flatMap(s=>s.parts.map(p=>p.topic.toLowerCase())).join(" ");
    for(const term of ["query optimisation","not exists","bcnf","4nf","conflict serializability","mvcc","distributed fragmentation","warehouse"]) expect(topics).toContain(term);
  });
});
