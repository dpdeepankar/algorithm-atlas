import { describe, expect, it } from "vitest";
import rawCatalog from "../../../content/courses/dsa/search-catalog.json";
import type { SearchCatalogEntry } from "../../../packages/content-engine/src/search";
import { buildCurriculumRegistry } from "../../../packages/content-engine/src";
import { buildSearchDocuments, searchCurriculum, searchDocuments } from "../../../packages/content-engine/src/search";
import manifest from "../../../content/courses/dsa/manifest.json";

const catalog = rawCatalog as SearchCatalogEntry[];
const registry = buildCurriculumRegistry(manifest);
const documents = buildSearchDocuments(registry, catalog);

describe("curriculum search", () => {
  it("resolves common algorithm aliases such as DFS and DP", () => {
    expect(searchDocuments(documents, "DFS")[0]).toMatchObject({ title: "Depth-first search", kind: "algorithm", matchedBy: "alias" });
    expect(searchDocuments(documents, "DP")[0]).toMatchObject({ title: "Dynamic programming", kind: "concept", matchedBy: "alias" });
  });
  it("ranks exact title matches ahead of metadata matches", () => {
    const results = searchCurriculum(registry, catalog, "arrays");
    expect(results[0].kind).toBe("lesson");
    expect(results[0].title).toContain("Arrays");
  });
  it("searches module topic labels and concept aliases", () => {
    expect(searchDocuments(documents, "BST")[0].title).toBe("Binary search tree");
    expect(searchDocuments(documents, "linked lists").some((item) => item.kind === "module")).toBe(true);
  });
  it("excludes unpublished lessons from the index", () => {
    const withDraft = { ...registry, lessons: [...registry.lessons, { ...registry.lessons[0], id: "draft-only", title: "Secret draft lesson", status: "draft" as const }] };
    expect(buildSearchDocuments(withDraft, catalog).some((item) => item.id === "draft-only")).toBe(false);
  });
  it("returns no results for empty input and supports result limits", () => {
    expect(searchDocuments(documents, "   ")).toEqual([]);
    expect(searchDocuments(documents, "data", 2)).toHaveLength(2);
  });
  it("requires every query token to match the same document", () => {
    expect(searchDocuments(documents, "arrays unicorn")).toEqual([]);
  });
});
