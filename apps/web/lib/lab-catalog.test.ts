import { describe, expect, it } from "vitest";
import courseManifest from "../../../content/courses/dsa/manifest.json";
import labManifest from "../../../content/courses/dsa/lab-manifest.json";
import { algorithmDefinitions, getAlgorithmDefinition, getCanonicalLabId } from "./lab-catalog";

describe("unified DSA practical registry", () => {
  it("keeps practical identifiers and canonical routes unique", () => {
    const practicalIds = labManifest.practicals.map((practical) => practical.id);
    const routes = labManifest.practicals.map((practical) => practical.labPath);

    expect(labManifest.practicals).toHaveLength(20);
    expect(new Set(practicalIds).size).toBe(practicalIds.length);
    expect(new Set(routes).size).toBe(routes.length);
    expect(algorithmDefinitions.map((definition) => definition.id).length).toBe(
      new Set(algorithmDefinitions.map((definition) => definition.id)).size,
    );
  });

  it("resolves every registered practical route to a published lab definition", () => {
    for (const practical of labManifest.practicals) {
      const routeId = practical.labPath.split("/").filter(Boolean).at(-1) ?? "";
      expect(routeId, practical.id).not.toBe("");
      expect(getAlgorithmDefinition(routeId), practical.id).toBeDefined();
      expect(getAlgorithmDefinition(routeId)?.id, practical.id).toBe(routeId);
    }
  });

  it("links every practical only to published canonical theory lessons", () => {
    const publishedLessonIds = new Set(
      courseManifest.lessons
        .filter((lesson) => lesson.status === "published")
        .map((lesson) => lesson.id),
    );

    for (const practical of labManifest.practicals) {
      expect(practical.lessonIds.length, practical.id).toBeGreaterThan(0);
      for (const lessonId of practical.lessonIds) {
        expect(publishedLessonIds.has(lessonId), practical.id + " -> " + lessonId).toBe(true);
      }
    }
  });

  it("registers the dynamic-programming practical against its complete theory sequence", () => {
    const practical = labManifest.practicals.find((entry) => entry.id === "dynamic-programming");
    expect(practical?.labPath).toBe("/labs/dynamic-programming");
    expect(getAlgorithmDefinition("dynamic-programming")?.id).toBe("dynamic-programming");
    expect(practical?.lessonIds).toEqual([
      "dsa-lesson-ad04",
      "dsa-lesson-ad05",
      "dsa-lesson-ad06",
      "dsa-lesson-ad07",
    ]);
    for (const lessonId of practical?.lessonIds ?? []) {
      expect(courseManifest.lessons.find((lesson) => lesson.id === lessonId)?.status).toBe("published");
    }
  });

  it("preserves legacy lab aliases without publishing duplicate definitions", () => {
    const aliases = [
      ["ignou-array-memory", "array-memory"],
      ["ignou-complexity-analysis", "complexity-analysis"],
      ["ignou-linked-lists", "list-representations"],
      ["ignou-skip-list", "skip-list"],
      ["ignou-stacks", "stack-implementations"],
      ["ignou-queues", "queue-implementations"],
      ["ignou-tree-traversals", "tree-traversals"],
    ] as const;

    for (const [legacyId, canonicalId] of aliases) {
      expect(getCanonicalLabId(legacyId)).toBe(canonicalId);
      expect(getAlgorithmDefinition(legacyId)?.id).toBe(canonicalId);
    }
    expect(algorithmDefinitions.some((definition) => definition.id.startsWith("ignou-"))).toBe(false);
  });
});
