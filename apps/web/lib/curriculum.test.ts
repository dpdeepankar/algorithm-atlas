import { describe, expect, it } from "vitest";
import { dsaModules, dsaRegistry, ignouModules, ignouRegistry } from "./curriculum";
import syllabusMap from "../../../content/courses/ignou-mcs-208/syllabus-map.json";
import labManifest from "../../../content/courses/ignou-mcs-208/lab-manifest.json";

describe("DSA curriculum", () => {
  it("has unique, ordered module identifiers", () => {
    const ids = dsaModules.map((module) => module.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toEqual(["01", "02", "03", "04", "05", "06"]);
  });

  it("publishes all 64 lessons across the six modules", () => {
    expect(dsaModules[0]?.level).toBe("Foundation");
    expect(dsaModules[1]?.level).toBe("Core");
    expect(dsaModules.at(-1)?.level).toBe("Advanced");
    expect(dsaModules.map((module) => module.lessonCount)).toEqual([12, 10, 12, 9, 9, 12]);
    expect(dsaModules.reduce((sum, module) => sum + module.lessonCount, 0)).toBe(64);
  });

  it("does not contain empty modules", () => {
    expect(dsaModules.every((module) => module.title.length > 0 && module.topics.length > 0)).toBe(true);
  });

  it("keeps IGNOU MCS-208 as a separate, syllabus-mapped course", () => {
    expect(ignouRegistry.course.slug).toBe("ignou-mcs-208");
    expect(ignouModules.map((module) => module.title)).toEqual([
      "Unit 1 — Analysis of Algorithms",
      "Unit 2 — Arrays, Pointers and Structures",
      "Unit 3 — Lists",
      "Unit 4 — Stacks",
      "Unit 5 — Queues",
      "Unit 6 — Trees",
      "Unit 7 — Advanced Trees",
      "Unit 8 — Graphs",
      "Unit 9 — Searching and Sorting",
      "Unit 10 — Hashing",
      "Unit 11 — Advanced Data Structures",
      "Unit 12 — File Structures",
    ]);
    expect(ignouRegistry.lessons).toHaveLength(29);
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u03-skip-lists")).toBe("/learn/ignou-mcs-208/unit-3-lists/skip-lists");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u04-stacks")).toBe("/learn/ignou-mcs-208/unit-4-stacks/stacks-and-multiple-stacks");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u05-queues")).toBe("/learn/ignou-mcs-208/unit-5-queues/queues-deques-and-priority-queues");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u06-tree-adt")).toBe("/learn/ignou-mcs-208/unit-6-trees/tree-adt-and-binary-tree-representation");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u06-traversals")).toBe("/learn/ignou-mcs-208/unit-6-trees/recursive-and-iterative-tree-traversals");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u07-avl")).toBe("/learn/ignou-mcs-208/unit-7-advanced-trees/avl-trees-and-rotations");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u07-btree-splay")).toBe("/learn/ignou-mcs-208/unit-7-advanced-trees/b-trees-and-splay-trees");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u07-rb-aa")).toBe("/learn/ignou-mcs-208/unit-7-advanced-trees/red-black-and-aa-trees");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u08-graph-models")).toBe("/learn/ignou-mcs-208/unit-8-graphs/graph-models-traversal-and-connectivity");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u08-shortest-paths")).toBe("/learn/ignou-mcs-208/unit-8-graphs/shortest-path-algorithms");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u08-mst")).toBe("/learn/ignou-mcs-208/unit-8-graphs/minimum-cost-spanning-trees");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u08-scc")).toBe("/learn/ignou-mcs-208/unit-8-graphs/strongly-connected-components");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u09-searching")).toBe("/learn/ignou-mcs-208/unit-9-searching-and-sorting/searching-algorithms");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u09-internal-sorting")).toBe("/learn/ignou-mcs-208/unit-9-searching-and-sorting/internal-sorting-algorithms");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u09-multi-key")).toBe("/learn/ignou-mcs-208/unit-9-searching-and-sorting/sorting-on-several-keys");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u09-external")).toBe("/learn/ignou-mcs-208/unit-9-searching-and-sorting/external-sorting-algorithms");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u10-hash-functions")).toBe("/learn/ignou-mcs-208/unit-10-hashing/hash-functions-and-index-mapping");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u10-collisions")).toBe("/learn/ignou-mcs-208/unit-10-hashing/collision-resolution-and-double-hashing");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u10-load-factor")).toBe("/learn/ignou-mcs-208/unit-10-hashing/load-factor-and-rehashing");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u02-arrays-pointers-structures")).toBe(
      "/learn/ignou-mcs-208/unit-2-arrays-pointers-and-structures/arrays-pointers-and-structures",
    );
  });

  it("tracks all 12 MCS-208 units and 20 MCSL-209 practical sessions", () => {
    expect(syllabusMap.units).toHaveLength(12);
    expect(syllabusMap.units.map((unit) => unit.unit)).toEqual(Array.from({ length: 12 }, (_, index) => index + 1));
    expect(syllabusMap.units.every((unit) => unit.milestone && unit.topics.length > 0)).toBe(true);
    expect(labManifest.sessions).toHaveLength(20);
    expect(labManifest.sessions.filter((session) => session.track === "Data Structures Programming")).toHaveLength(10);
    expect(labManifest.sessions.filter((session) => session.track === "Algorithms")).toHaveLength(10);
    expect(labManifest.sessions[0]).toMatchObject({ status: "in-progress", labPath: "/labs/ignou-array-memory" });
    expect(labManifest.sessions[10]).toMatchObject({ status: "in-progress", labPath: "/labs/ignou-complexity-analysis" });
    expect(labManifest.sessions.slice(1, 4).every((session) => session.status === "in-progress")).toBe(true);
    expect(syllabusMap.units[2].lessonIds).toHaveLength(3);
    expect(syllabusMap.units[3].lessonIds).toEqual(["ignou-mcs208-u04-stacks"]);
    expect(syllabusMap.units[4].lessonIds).toEqual(["ignou-mcs208-u05-queues"]);
    expect(labManifest.sessions.slice(4, 9).every((session) => session.status === "in-progress")).toBe(true);
    expect(syllabusMap.units[5].lessonIds).toHaveLength(2);
    expect(syllabusMap.units[5].reusedLessonIds).toContain("tr03-tree-traversals");
    expect(labManifest.sessions[8].reusedLessonIds).toContain("tr05-bst-deletion-and-complexity");
    expect(labManifest.sessions[7].labPath).toBe("/labs/ignou-tree-traversals");
    expect(labManifest.sessions[8].labPath).toBe("/labs/binary-search-tree");
    expect(labManifest.sessions[8].milestone).toBe("M31");
    expect(labManifest.sessions[8].relatedLabPaths).toEqual(["/labs/avl-tree", "/labs/red-black-tree"]);
    expect(labManifest.sessions[8].officialManualSessions).toEqual([13, 14, 19, 20]);
    expect(labManifest.sessions[8].officialManualSections).toEqual(["1.9 Advanced Trees", "1.12 Advanced Data Structures"]);
    expect(labManifest.sessions[8].officialManualExercises).toHaveLength(5);
    expect(syllabusMap.units[6].lessonIds).toHaveLength(3);
    expect(syllabusMap.units[7].lessonIds).toHaveLength(4);
    expect(syllabusMap.units[7].reusedLessonIds).toContain("dsa-lesson-gr04");
    expect(syllabusMap.units[7].reusedLessonIds).toContain("dsa-lesson-go09");
    expect(syllabusMap.units[7].reusedLessonIds?.every((id) => dsaRegistry.lessons.some((lesson) => lesson.id === id)) ?? false).toBe(true);
    expect(labManifest.sessions[15]).toMatchObject({ milestone: "M32", status: "in-progress", labPath: "/labs/breadth-first-search" });
    expect(labManifest.sessions[16]).toMatchObject({ milestone: "M32", status: "in-progress", labPath: "/labs/strongly-connected-components" });
    expect(labManifest.sessions[17]).toMatchObject({ milestone: "M32", status: "in-progress", labPath: "/labs/dijkstra" });
    expect(labManifest.sessions[18]).toMatchObject({ milestone: "M32", status: "in-progress", labPath: "/labs/minimum-spanning-tree" });
    expect(syllabusMap.units[8].lessonIds).toHaveLength(4);
    expect(syllabusMap.units[8].reusedLessonIds).toContain("dsa-lesson-f08");
    expect(syllabusMap.units[8].reusedLessonIds).toContain("dsa-lesson-tr10");
    expect(syllabusMap.units[8].reusedLessonIds?.every((id) => dsaRegistry.lessons.some((lesson) => lesson.id === id)) ?? false).toBe(true);
    expect(labManifest.sessions[11]).toMatchObject({ milestone: "M33", status: "in-progress", labPath: "/labs/linear-search" });
    expect(labManifest.sessions[12]).toMatchObject({ milestone: "M33", status: "in-progress", labPath: "/labs/bubble-sort" });
    expect(labManifest.sessions[13]).toMatchObject({ milestone: "M33", status: "in-progress", labPath: "/labs/quick-sort" });
    expect(labManifest.sessions[14]).toMatchObject({ milestone: "M33", status: "in-progress", labPath: "/labs/heap-sort" });
    expect(labManifest.sessions[19]).toMatchObject({ milestone: "M33", status: "in-progress", labPath: "/labs/external-sorting" });
    expect(syllabusMap.units[9].lessonIds).toHaveLength(3);
    expect(syllabusMap.units[9].reusedLessonIds).toEqual(["dsa-lesson-ds08", "dsa-lesson-ds09", "dsa-lesson-ds10"]);
    expect(syllabusMap.units[9].reusedLessonIds?.every((id) => dsaRegistry.lessons.some((lesson) => lesson.id === id)) ?? false).toBe(true);
    expect(labManifest.sessions[9]).toMatchObject({ milestone: "M34", status: "in-progress", labPath: "/labs/hash-table" });
    expect(labManifest.sessions.filter((session) => session.status === "planned").map((session) => session.session)).toEqual([]);
    expect(syllabusMap.units[10].milestone).toBe("M35");
    expect(syllabusMap.units[10].lessonIds).toEqual(["ignou-mcs208-u11-scapegoat", "ignou-mcs208-u11-binary-trie", "ignou-mcs208-u11-xfast-yfast"]);
    expect(syllabusMap.units[10].reusedLessonIds).toContain("dsa-lesson-tr12");
    expect(syllabusMap.units[10].reusedLessonIds?.every((id) => dsaRegistry.lessons.some((lesson) => lesson.id === id)) ?? false).toBe(true);
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u11-scapegoat")).toBe("/learn/ignou-mcs-208/unit-11-advanced-data-structures/scapegoat-trees");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u11-binary-trie")).toBe("/learn/ignou-mcs-208/unit-11-advanced-data-structures/binary-tries");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u11-xfast-yfast")).toBe("/learn/ignou-mcs-208/unit-11-advanced-data-structures/x-fast-and-y-fast-tries");
    expect(syllabusMap.units[11].milestone).toBe("M36");
    expect(syllabusMap.units[11].lessonIds).toEqual(["ignou-mcs208-u12-file-concepts", "ignou-mcs208-u12-sequential-direct", "ignou-mcs208-u12-indexed-sequential"]);
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u12-file-concepts")).toBe("/learn/ignou-mcs-208/unit-12-file-structures/file-concepts-and-organization");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u12-sequential-direct")).toBe("/learn/ignou-mcs-208/unit-12-file-structures/sequential-and-direct-files");
    expect(ignouRegistry.getLessonRoute("ignou-mcs208-u12-indexed-sequential")).toBe("/learn/ignou-mcs-208/unit-12-file-structures/indexed-sequential-files");
    expect(labManifest.supplementalPractice).toHaveLength(4);
    expect(labManifest.supplementalPractice[0]).toMatchObject({ labPath: "/labs/scapegoat-tree", milestone: "M35" });
    expect(labManifest.supplementalPractice[1]).toMatchObject({ labPath: "/labs/binary-trie", milestone: "M35" });
    expect(labManifest.supplementalPractice[2]).toMatchObject({ labPath: "/labs/trie", status: "reused" });
    expect(labManifest.supplementalPractice[3]).toMatchObject({ labPath: "/labs/file-organization", milestone: "M36" });
    expect(labManifest.sessions).toHaveLength(20);
  });

  it("keeps the original DSA route namespace unchanged", () => {
    expect(dsaRegistry.getLessonRoute("dsa-lesson-arrays")).toBe("/learn/dsa/linear-data-structures/arrays");
  });
});
