import { describe, expect, it } from "vitest";
import sources from "../../../content/courses/dbms/pyq-sources.json";
import syllabus from "../../../content/courses/dbms/syllabus-map.json";
import topicMap from "../../../content/courses/dbms/pyq-topic-map.json";

describe("DBMS syllabus and PYQ foundation", () => {
  const paperIds = new Set(sources.papers.map((paper) => paper.id));

  it("preserves the official four-block, sixteen-unit syllabus", () => {
    expect(syllabus.courseCode).toBe("MCS-207");
    expect(syllabus.programme).toBe("BCA_NEW");
    expect(syllabus.credits).toBe(4);
    expect(syllabus.blocks).toHaveLength(4);
    expect(syllabus.units).toHaveLength(16);
    expect(syllabus.units.map((unit) => unit.unit)).toEqual(Array.from({ length: 16 }, (_, index) => index + 1));
    const mappedUnits = syllabus.blocks.flatMap((block) => block.units).sort((a, b) => a - b);
    expect(mappedUnits).toEqual(Array.from({ length: 16 }, (_, index) => index + 1));
    expect(syllabus.units.every((unit) => unit.topics.length > 0 && unit.plannedLessons.length > 0)).toBe(true);
    expect(syllabus.units.reduce((total, unit) => total + unit.plannedLessons.length, 0)).toBe(77);
  });

  it("catalogues twenty-one official papers with stable unique provenance IDs", () => {
    expect(sources.paperCount).toBe(21);
    expect(sources.papers).toHaveLength(21);
    expect(paperIds.size).toBe(21);
    expect(sources.papers.every((paper) => paper.authority === "official-ignou")).toBe(true);
    expect(sources.papers.every((paper) => paper.verificationStatus === "official-pdf-opened")).toBe(true);
    expect(sources.papers.every((paper) => paper.officialUrl.startsWith("https://"))).toBe(true);
    expect(sources.papers.filter((paper) => paper.syllabusEra === "current-mcs207")).toHaveLength(5);
  });

  it("preserves the February 2021 printed date for the December 2020 archive paper", () => {
    const delayedPaper = sources.papers.find((paper) => paper.id === "mcs023-2020-dec");
    expect(delayedPaper?.session).toContain("February 2021");
    expect(delayedPaper?.notes).toContain("February 2021");
  });

  it("keeps historical MCS-023 and current MCS-207 papers distinguishable", () => {
    expect(sources.papers.find((paper) => paper.id === "mcs023-2019-jun")?.paperCode).toBe("MCS-023");
    expect(sources.papers.find((paper) => paper.id === "mcs207-2026-jun")?.paperCode).toBe("MCS-207");
    expect(sources.papers.find((paper) => paper.id === "mcs207-2024-jun")?.programme).toBe("PGDCA-NEW");
  });

  it("resolves every PYQ topic-map source reference to the source catalogue", () => {
    for (const theme of topicMap.themes) {
      for (const paperId of theme.evidencePaperIds) expect(paperIds.has(paperId)).toBe(true);
      for (const unit of theme.currentSyllabusUnits) expect(unit).toBeGreaterThanOrEqual(1);
      for (const unit of theme.currentSyllabusUnits) expect(unit).toBeLessThanOrEqual(16);
    }
  });

  it("maps distributed database fragmentation and replication as a Unit 16 exam-evidence extension", () => {
    const theme = topicMap.themes.find((item) => item.id === "dbms-pyq-distributed-databases");
    expect(theme?.priority).toBe("high");
    expect(theme?.currentSyllabusUnits).toContain(16);
    expect(theme?.evidencePaperIds).toContain("mcs207-2025-dec");
    const unit = syllabus.units.find((item) => item.unit === 16);
    expect(unit?.topics.some((topic) => topic.includes("fragmentation and replication"))).toBe(true);
    expect(unit?.topics.some((topic) => topic.includes("Blockchain"))).toBe(true);
  });
});
