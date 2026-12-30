import { describe, expect, it } from "vitest";
import bank from "../../../content/courses/dbms/question-bank.json";

const question = (id: string) => {
  const item = bank.units.flatMap((unit) => unit.questions).find((entry) => entry.id === id);
  if (!item) throw new Error(`Missing DBMS question ${id}`);
  return item;
};

describe("DBMS Unit 12 query-cost and rewrite invariants", () => {
  it("reconciles external merge-sort run count, fan-in, passes and page I/O", () => {
    const pages = 900;
    const buffers = 90;
    const initialRuns = Math.ceil(pages / buffers);
    const mergeFanIn = buffers - 1;
    const mergePasses = Math.ceil(Math.log(initialRuns) / Math.log(mergeFanIn));
    const totalPageIo = 2 * pages * (1 + mergePasses);

    expect(initialRuns).toBe(10);
    expect(mergeFanIn).toBe(89);
    expect(mergePasses).toBe(1);
    expect(totalPageIo).toBe(3600);

    const item = question("dbms-u12-q03");
    expect(item.answerSummary).toContain("ceil(900/90)=10");
    expect(item.answerSummary).toContain("89 runs");
    expect(item.answerSummary).toContain("3,600 page I/Os");
  });

  it("reconciles both simple page nested-loop join orientations", () => {
    const pagesR = 500;
    const pagesS = 40;
    const rOuter = pagesR + pagesR * pagesS;
    const sOuter = pagesS + pagesS * pagesR;

    expect(rOuter).toBe(20500);
    expect(sOuter).toBe(20040);
    expect(sOuter).toBeLessThan(rOuter);

    const item = question("dbms-u12-q04");
    expect(item.answerSummary).toContain("20,500");
    expect(item.answerSummary).toContain("20,040");
    expect(item.solutionSteps.join(" ")).toMatch(/smaller relation is the outer input/i);
  });

  it("reconciles uniform equality selectivity and expected cardinality", () => {
    const rows = 100000;
    const distinctValues = 500;
    const selectivity = 1 / distinctValues;
    const expectedRows = rows * selectivity;

    expect(selectivity).toBe(0.002);
    expect(expectedRows).toBe(200);

    const item = question("dbms-u12-q06");
    expect(item.answerSummary).toContain("0.2%");
    expect(item.answerSummary).toContain("200 rows");
    expect(item.solutionSteps.join(" ")).toMatch(/uniformly distributed/i);
  });

  it("keeps join keys and required output attributes through projection pushdown", () => {
    const item = question("dbms-u12-q05");
    const steps = item.solutionSteps.join(" ");

    expect(steps).toContain("R.C");
    expect(steps).toContain("S.C");
    expect(steps).toContain("R.A");
    expect(steps).toContain("S.D");
    expect(item.remediation.join(" ")).toMatch(/outer joins/i);
  });

  it("distinguishes virtual views from stored materialized results", () => {
    const item = question("dbms-u12-q08");
    const steps = item.solutionSteps.join(" ");

    expect(steps).toMatch(/query definition/i);
    expect(steps).toMatch(/stores derived rows/i);
    expect(steps).toMatch(/refresh/i);
    expect(steps).toMatch(/staleness/i);
  });
});
