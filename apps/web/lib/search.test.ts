import { describe, expect, it } from "vitest";
import rawCatalog from "../../../content/courses/dsa/search-catalog.json";
import type { SearchCatalogEntry } from "../../../packages/content-engine/src/search";
import { buildSearchDocuments, searchCurriculum, searchDocuments } from "../../../packages/content-engine/src/search";
import { dsaRegistry, statisticalTechniquesRegistry, terraformMasteryRegistry, curriculumRegistries } from "./curriculum";

const catalog = rawCatalog as SearchCatalogEntry[];
const documents = buildSearchDocuments(dsaRegistry, catalog);

describe("unified curriculum search", () => {
  it("resolves common algorithm aliases such as DFS and DP", () => {
    expect(searchDocuments(documents, "DFS")[0]).toMatchObject({ title: "Depth-first search", kind: "algorithm", matchedBy: "alias" });
    expect(searchDocuments(documents, "DP")[0]).toMatchObject({ title: "Dynamic programming", kind: "concept", matchedBy: "alias" });
  });
  it("ranks exact title matches ahead of metadata matches", () => {
    const results = searchCurriculum(dsaRegistry, catalog, "arrays");
    expect(results[0].kind).toBe("lesson");
    expect(results[0].title).toContain("Arrays");
  });
  it("searches the expanded curriculum and its additional concepts", () => {
    expect(searchCurriculum(dsaRegistry, catalog, "skip lists").some((item) => item.title === "Skip Lists")).toBe(true);
    expect(searchCurriculum(dsaRegistry, catalog, "indexed sequential files").some((item) => item.title === "Indexed-Sequential Files")).toBe(true);
  });
  it("registers all courses and excludes unpublished lessons from a single-course index", () => {
    expect(curriculumRegistries).toHaveLength(4);
    const withDraft = { ...dsaRegistry, lessons: [...dsaRegistry.lessons, { ...dsaRegistry.lessons[0], id: "draft-only", title: "Secret draft lesson", status: "draft" as const }] };
    expect(buildSearchDocuments(withDraft, catalog).some((item) => item.id === "draft-only")).toBe(false);
  });
  it("finds statistical course lessons through the shared search index", () => {
    const statsDocuments = buildSearchDocuments(statisticalTechniquesRegistry, []);
    expect(searchDocuments(statsDocuments, "probability")[0]).toMatchObject({ title: "Probability Concepts", kind: "lesson" });
    expect(searchDocuments(statsDocuments, "ANOVA")[0]?.title).toBe("One-Way ANOVA: Comparing Several Population Means");
  });
  it("indexes published Terraform Mastery lessons in the shared search engine", () => {
    const terraformDocuments = buildSearchDocuments(terraformMasteryRegistry, []);
    expect(searchDocuments(terraformDocuments, "infrastructure as code")[0]).toMatchObject({
      id: "terraform-lesson-iac-first-principles",
      kind: "lesson",
      title: "Infrastructure as Code and Terraform's First Principles",
    });
  });
  it("returns no results for empty input and supports result limits", () => {
    expect(searchDocuments(documents, "   ")).toEqual([]);
    expect(searchDocuments(documents, "data", 2)).toHaveLength(2);
  });
});
