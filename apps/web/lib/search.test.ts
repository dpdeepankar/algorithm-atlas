import { describe, expect, it } from "vitest";
import rawCatalog from "../../../content/courses/dsa/search-catalog.json";
import type { SearchCatalogEntry } from "../../../packages/content-engine/src/search";
import { buildCurriculumRegistry } from "../../../packages/content-engine/src";
import { buildSearchDocuments, searchCurriculum, searchDocuments } from "../../../packages/content-engine/src/search";
import manifest from "../../../content/courses/dsa/manifest.json";
import ignouManifest from "../../../content/courses/ignou-mcs-208/manifest.json";

const catalog = rawCatalog as SearchCatalogEntry[];
const registry = buildCurriculumRegistry(manifest);
const documents = buildSearchDocuments(registry, catalog);
const ignouRegistry = buildCurriculumRegistry(ignouManifest);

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
  it("indexes IGNOU course lessons and resolves their own route namespace", () => {
    const results = searchCurriculum(ignouRegistry, [], "sparse matrices");
    expect(results.some((result) => result.kind === "lesson" && result.title === "Arrays, Pointers and Structures" && result.href === "/learn/ignou-mcs-208/unit-2-arrays-pointers-and-structures/arrays-pointers-and-structures")).toBe(true);
  });
  it("indexes MCS-208 Unit 3 lists and skip-list lessons", () => {
    const listResults = searchCurriculum(ignouRegistry, [], "circular linked lists");
    expect(listResults.some((result) => result.kind === "lesson" && result.title === "Singly, Doubly and Circular Linked Lists")).toBe(true);
    const skipResults = searchCurriculum(ignouRegistry, [], "skip lists");
    expect(skipResults.some((result) => result.kind === "lesson" && result.title === "Skip Lists")).toBe(true);
  });
  it("indexes MCS-208 stack and queue lessons", () => {
    expect(searchCurriculum(ignouRegistry, [], "multiple stacks").some((result) => result.kind === "lesson" && result.title === "Stacks and Multiple Stacks")).toBe(true);
    expect(searchCurriculum(ignouRegistry, [], "circular queues deques").some((result) => result.kind === "lesson" && result.title === "Queues, Circular Queues, Deques and Priority Queues")).toBe(true);
  });
  it("indexes MCS-208 binary-tree and traversal lessons", () => {
    expect(searchCurriculum(ignouRegistry, [], "binary tree representation").some((result) => result.kind === "lesson" && result.title === "Tree ADT and Binary Tree Representation")).toBe(true);
    expect(searchCurriculum(ignouRegistry, [], "iterative level order traversal").some((result) => result.kind === "lesson" && result.title === "Recursive and Iterative Binary Tree Traversals")).toBe(true);
  });
  it("requires every query token to match the same document", () => {
    expect(searchDocuments(documents, "arrays unicorn")).toEqual([]);
  });
});
