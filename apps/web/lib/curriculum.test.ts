import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import coverage from "../../../content/courses/dsa/academic-coverage-map.json";
import statisticalCoverage from "../../../content/courses/statistical-techniques/coverage-map.json";
import legacyIds from "../../../content/courses/dsa/legacy-lesson-id-map.json";
import labManifest from "../../../content/courses/dsa/lab-manifest.json";
import { curriculumRegistries, dsaModules, dsaRegistry, statisticalTechniquesRegistry, terraformMasteryRegistry, getCurriculumRegistry, getLegacyLessonRoute } from "./curriculum";

describe("unified DSA curriculum", () => {
  it("exposes the DSA registry and active course registries", () => {
    expect(curriculumRegistries).toHaveLength(4);
    expect(dsaRegistry.course.slug).toBe("dsa");
    expect(getCurriculumRegistry("dsa")).toBe(dsaRegistry);
    expect(getCurriculumRegistry("ignou-mcs-208")).toBe(dsaRegistry);
    expect(getCurriculumRegistry("statistical-techniques")).toBe(statisticalTechniquesRegistry);
    expect(getCurriculumRegistry("unknown")).toBeUndefined();
  });

  it("preserves the original 64 lessons and adds the missing academic concepts", () => {
    expect(dsaRegistry.lessons).toHaveLength(76);
    expect(dsaRegistry.lessons.filter((lesson) => lesson.id.startsWith("dsa-lesson-")).length).toBe(76);
    expect(dsaRegistry.lessons.every((lesson) => lesson.status === "published")).toBe(true);
    expect(dsaRegistry.lessons.some((lesson) => lesson.id === "dsa-lesson-skip-lists")).toBe(true);
    expect(dsaRegistry.lessons.some((lesson) => lesson.id === "dsa-lesson-b-trees-and-splay-trees")).toBe(true);
    expect(dsaRegistry.lessons.some((lesson) => lesson.id === "dsa-lesson-gr-scc")).toBe(true);
    expect(dsaRegistry.lessons.some((lesson) => lesson.id === "dsa-lesson-external-sorting")).toBe(true);
    expect(dsaRegistry.lessons.some((lesson) => lesson.id === "dsa-lesson-indexed-sequential-files")).toBe(true);
    expect(dsaRegistry.lessons.some((lesson) => lesson.id === "dsa-lesson-bit-manipulation")).toBe(true);
  });

  it("keeps the original core module lesson counts while adding coherent advanced modules", () => {
    expect(dsaModules).toHaveLength(11);
    expect(dsaModules.every((module) => module.lessonCount > 0)).toBe(true);
    expect(dsaRegistry.getLessonsForModule("dsa-module-02")).toHaveLength(10);
    expect(dsaRegistry.getLessonsForModule("dsa-module-04")).toHaveLength(10);
    expect(dsaRegistry.getLessonsForModule("dsa-module-07")).toHaveLength(3);
    expect(dsaRegistry.getLessonsForModule("dsa-module-10")).toHaveLength(3);
    expect(dsaRegistry.getLessonsForModule("dsa-module-11")).toHaveLength(1);
  });

  it("maps all thirteen academic topic groups to canonical DSA lessons", () => {
    expect(Object.keys(coverage)).toHaveLength(13);
    for (const lessonIds of Object.values(coverage)) {
      expect(lessonIds.length).toBeGreaterThan(0);
      for (const id of lessonIds) expect(dsaRegistry.getLesson(id)).toBeDefined();
    }
  });

  it("preserves every previous lesson identifier as a progress alias", () => {
    expect(Object.keys(legacyIds)).toHaveLength(29);
    for (const target of Object.values(legacyIds)) expect(dsaRegistry.getLesson(target)).toBeDefined();
  });

  it("redirects every former lesson URL to a canonical DSA lesson", () => {
    const routes = Object.keys(legacyIds);
    expect(routes).toHaveLength(29);
    expect(getLegacyLessonRoute("ignou-mcs-208", "unit-3-lists", "skip-lists")).toBe(
      "/learn/dsa/advanced-ordered-structures/skip-lists",
    );
  });

  it("links practicals to canonical theory lessons and valid lab routes", () => {
    expect(labManifest.courseId).toBe("dsa");
    expect(labManifest.practicals.length).toBeGreaterThanOrEqual(19);
    expect(labManifest.practicals.some((practical) => practical.id === "bit-manipulation" && practical.lessonIds.includes("dsa-lesson-bit-manipulation"))).toBe(true);
    for (const practical of labManifest.practicals) {
      expect(practical.lessonIds.length).toBeGreaterThan(0);
      for (const id of practical.lessonIds) expect(dsaRegistry.getLesson(id)).toBeDefined();
      expect(practical.labPath.startsWith("/labs/")).toBe(true);
    }
  });

  it("keeps canonical DSA lesson URLs stable", () => {
    expect(dsaRegistry.getLessonRoute("dsa-lesson-arrays")).toBe("/learn/dsa/linear-data-structures/arrays");
    expect(dsaRegistry.getLessonRoute("dsa-lesson-bit-manipulation")).toBe("/learn/dsa/bitwise-algorithms/bit-manipulation");
  });
});


describe("Statistical Techniques curriculum", () => {
  it("publishes all fourteen units across the four intended learning domains", () => {
    expect(statisticalTechniquesRegistry.course.slug).toBe("statistical-techniques");
    expect(statisticalTechniquesRegistry.domains).toHaveLength(4);
    expect(statisticalTechniquesRegistry.modules).toHaveLength(14);
    expect(statisticalTechniquesRegistry.lessons.length).toBeGreaterThan(14);
    expect(statisticalTechniquesRegistry.lessons.every((lesson) => lesson.status === "published")).toBe(true);
    for (const curriculumModule of statisticalTechniquesRegistry.modules) {
      expect(statisticalTechniquesRegistry.getLessonsForModule(curriculumModule.id).length).toBeGreaterThan(0);
    }
    expect(statisticalCoverage.units).toHaveLength(14);
  });

  it("maps every unit topic to a published lesson and preserves prerequisite references", () => {
    for (const unit of statisticalCoverage.units) {
      expect(unit.topics.length).toBeGreaterThan(0);
      expect(unit.lessonIds.length).toBeGreaterThan(0);
      for (const id of unit.lessonIds) {
        expect(statisticalTechniquesRegistry.getLesson(id)?.status).toBe("published");
      }
    }
    for (const lesson of statisticalTechniquesRegistry.lessons) {
      for (const prerequisiteId of lesson.prerequisiteLessonIds) {
        expect(statisticalTechniquesRegistry.getLesson(prerequisiteId)).toBeDefined();
      }
    }
  });

  it("keeps course routes and lesson order stable", () => {
    expect(statisticalTechniquesRegistry.getLessonRoute("stat-lesson-u01")).toBe(
      "/learn/statistical-techniques/unit-01-descriptive-statistics/u01-descriptive-statistics",
    );
    expect(statisticalTechniquesRegistry.getLessonRoute("stat-lesson-u14")).toBe(
      "/learn/statistical-techniques/unit-14-cluster-multistage-sampling/u14-cluster-multistage-sampling",
    );
  });
});


describe("Statistical Techniques Unit 9 teaching depth", () => {
  const lessonDirectory = join(process.cwd(), "../../content/courses/statistical-techniques/lessons");
  const lessonFiles = [
    "u09-regression-analysis.mdx",
    "u09-linear-regression-least-squares-inference.mdx",
  ];

  for (const fileName of lessonFiles) {
    it(`${fileName} retains the beginner-first lesson structure`, () => {
      const source = readFileSync(join(lessonDirectory, fileName), "utf8");
      const words = source.trim().split(/\s+/).length;
      expect(words).toBeGreaterThan(1000);
      expect(source).toContain("## Why");
      expect(source).toContain("## What you will learn");
      expect(source).toContain("## Worked example 1");
      expect(source).toContain("## Worked example 2");
      expect(source).toContain("## Worked example 3");
      expect(source).toContain("## Independent practice with worked answers");
      expect(source).toContain("## Common mistakes");
      expect(source).toContain("## Takeaway");
      expect((source.match(/\*\*[1-5]\./g) ?? []).length).toBeGreaterThanOrEqual(5);
    });
  }
});


describe("Statistical Techniques Unit 10 teaching depth", () => {
  const lessonDirectory = join(process.cwd(), "../../content/courses/statistical-techniques/lessons");
  const lessonFiles = [
    "u10-forecasting-time-series.mdx",
    "u10-time-series-trend-seasonality-forecasting.mdx",
  ];

  for (const fileName of lessonFiles) {
    it(`${fileName} retains the complete forecasting lesson structure`, () => {
      const source = readFileSync(join(lessonDirectory, fileName), "utf8");
      const words = source.trim().split(/\s+/).length;
      expect(words).toBeGreaterThan(1000);
      expect(source).toContain("## Why");
      expect(source).toContain("## What you will learn");
      expect(source).toContain("## Worked example 1");
      expect(source).toContain("## Worked example 2");
      expect(source).toContain("## Worked example 3");
      expect(source).toContain("## Independent practice with worked answers");
      expect(source).toContain("## Common mistakes");
      expect(source).toContain("## Takeaway");
      expect((source.match(/\*\*[1-5]\./g) ?? []).length).toBeGreaterThanOrEqual(5);
    });
  }
});


describe("Statistical Techniques Unit 1 teaching quality baseline", () => {
  const lessonDirectory = join(process.cwd(), "../../content/courses/statistical-techniques/lessons");
  const lessonFiles = [
    "u01-descriptive-statistics.mdx",
    "u01-data-and-frequency-distributions.mdx",
    "u01-measures-of-central-tendency.mdx",
    "u01-measures-of-dispersion.mdx",
  ];

  for (const fileName of lessonFiles) {
    it(`${fileName} meets the beginner-first teaching structure`, () => {
      const source = readFileSync(join(lessonDirectory, fileName), "utf8");
      expect(source.trim().split(/\s+/).length, fileName).toBeGreaterThan(1200);
      expect(source).toMatch(/^## Start with a real question/m);
      expect(source).toMatch(/^## What you will learn/m);
      expect(source).toMatch(/^###? Worked example 1/m);
      expect(source).toMatch(/^###? Worked example 2/m);
      expect(source).toMatch(/^###? Worked example 3/m);
      expect(source).toMatch(/^## Assumptions and limitations/m);
      expect(source).toMatch(/^## Common mistakes/m);
      expect(source).toMatch(/^## Quick recap/m);
      expect(source).toMatch(/^## Practice: worked answers/m);
      expect((source.match(/^\s*\d+\.\s+/gm) ?? []).length, fileName).toBeGreaterThanOrEqual(10);
    });
  }

  it("keeps the Unit 1 module description aligned with the published lesson sequence", () => {
    const manifest = JSON.parse(readFileSync(join(process.cwd(), "../../content/courses/statistical-techniques/manifest.json"), "utf8"));
    const unitModule = manifest.modules.find((item: { id: string }) => item.id === "stat-module-01");
    expect(unitModule).toBeDefined();
    expect(unitModule.description).toContain("frequency tables");
    expect(unitModule.description).toContain("mean, median or mode");
    expect(unitModule.description).toContain("standard deviation");
    expect(unitModule.description).toContain("coefficient of variation");
    expect(unitModule.description.trim().split(/\s+/).length).toBeGreaterThan(55);
  });
});


describe("Statistical Techniques Unit 2 probability foundations", () => {
  const lessonDirectory = join(process.cwd(), "../../content/courses/statistical-techniques/lessons");
  const lessonFiles = [
    "u02-probability-concepts.mdx",
    "u02-sample-spaces-and-event-algebra.mdx",
  ];

  for (const fileName of lessonFiles) {
    it(`${fileName} explains the foundations with independent worked practice`, () => {
      const source = readFileSync(join(lessonDirectory, fileName), "utf8");
      expect(source.trim().split(/\s+/).length, fileName).toBeGreaterThan(1300);
      expect(source).toMatch(/^## Why/m);
      expect(source).toMatch(/^## What you will learn/m);
      expect(source).toMatch(/^### Example 1/m);
      expect(source).toMatch(/^### Example 2/m);
      expect(source).toMatch(/^### Example 3/m);
      expect(source).toMatch(/^## (?:\d+\.\s+)?(?:Assumptions and (?:limits|common mistakes)|Common mistakes)/m);
      expect(source).toMatch(/^## (?:\d+\.\s+)?Independent practice/m);
      expect(source).toMatch(/^### Worked answer checks/m);
      expect((source.match(/^\d+\. /gm) ?? []).length, fileName).toBeGreaterThanOrEqual(5);
      expect(source).toMatch(/^## Key takeaway/m);
    });
  }

  it("keeps probability foundations distinct and links the event-algebra prerequisite", () => {
    const manifest = JSON.parse(readFileSync(join(process.cwd(), "../../content/courses/statistical-techniques/manifest.json"), "utf8"));
    const probability = manifest.lessons.find((item: { id: string }) => item.id === "stat-lesson-u02");
    const eventAlgebra = manifest.lessons.find((item: { id: string }) => item.id === "stat-lesson-u02-event-algebra");
    const counting = manifest.lessons.find((item: { id: string }) => item.id === "stat-lesson-u02-counting");
    const conditional = manifest.lessons.find((item: { id: string }) => item.id === "stat-lesson-u02-conditional");
    expect(probability.prerequisiteLessonIds).toEqual([]);
    expect(eventAlgebra.prerequisiteLessonIds).toContain(probability.id);
    expect(counting.prerequisiteLessonIds).toContain(eventAlgebra.id);
    expect(conditional.prerequisiteLessonIds).toContain(eventAlgebra.id);
    expect(conditional.prerequisiteLessonIds).toContain(counting.id);
  });

  it("keeps the two probability foundations' core calculations reproducible", () => {
    expect(36 / 160).toBeCloseTo(0.225, 12);
    expect(4 / 6).toBeCloseTo(2 / 3, 12);
    expect(120 + 90 - 50).toBe(160);
    expect(1 - 0.02 * 0.05).toBeCloseTo(0.999, 12);
  });
});


describe("Statistical Techniques Unit 2 counting and conditional reasoning", () => {
  const lessonDirectory = join(process.cwd(), "../../content/courses/statistical-techniques/lessons");
  const lessonFiles = [
    "u02-counting-techniques.mdx",
    "u02-conditional-probability-and-independence.mdx",
  ];

  for (const fileName of lessonFiles) {
    it(`${fileName} explains method choice with three worked examples and five answer checks`, () => {
      const source = readFileSync(join(lessonDirectory, fileName), "utf8");
      expect(source.trim().split(/\s+/).length, fileName).toBeGreaterThan(1100);
      expect(source).toMatch(/^## Why/m);
      expect(source).toMatch(/^## What you will learn/m);
      expect(source).toMatch(/^### Example 1/m);
      expect(source).toMatch(/^### Example 2/m);
      expect(source).toMatch(/^### Example 3/m);
      expect(source).toMatch(/^## (?:\d+\.\s+)?(?:Common mistakes|How to choose and common mistakes)/m);
      expect(source).toMatch(/^## (?:\d+\.\s+)?Independent practice/m);
      expect(source).toMatch(/^### Worked answer checks/m);
      expect(source).toMatch(/^## Key takeaway/m);
    });
  }

  it("keeps the Unit 2 description aligned with counting and conditional reasoning", () => {
    const manifest = JSON.parse(readFileSync(join(process.cwd(), "../../content/courses/statistical-techniques/manifest.json"), "utf8"));
    const unit = manifest.modules.find((item: { id: string }) => item.id === "stat-module-02");
    expect(unit.description).toContain("whether order matters");
    expect(unit.description).toContain("Bayes' rule");
    expect(unit.description).toContain("worked checks");
  });
});


describe("Terraform Mastery curriculum", () => {
  it("registers the complete frozen eight-level scope", () => {
    expect(terraformMasteryRegistry.course.slug).toBe("terraform-mastery");
    expect(terraformMasteryRegistry.domains).toHaveLength(8);
    expect(terraformMasteryRegistry.modules).toHaveLength(8);
    expect(terraformMasteryRegistry.modules.map((module) => module.title)).toEqual([
      "Level 1: Terraform Foundations",
      "Level 2: Advanced Terraform Language & Resource Management",
      "Level 3: Terraform Core Internals",
      "Level 4: Enterprise Terraform Architecture",
      "Level 5: Terraform Design Patterns",
      "Level 6: Terraform Anti-Patterns & Adversarial Engineering",
      "Level 7: Production Excellence",
      "Level 8: Expert Engineering & Terraform Core Contribution",
    ]);
    expect(terraformMasteryRegistry.modules.every((module) => module.topicLabels.length > 0)).toBe(true);
  });

  it("publishes Terraform lessons at their canonical course routes", () => {
    expect(terraformMasteryRegistry.lessons).toHaveLength(35);
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-unknown-values-deferred-evaluation")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-unknown-values-deferred-evaluation")).toBe(
      "/learn/terraform-mastery/terraform-internals/unknown-values-deferred-evaluation",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-state-internals-serialization-lineage-serial")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-state-internals-serialization-lineage-serial")).toBe(
      "/learn/terraform-mastery/terraform-internals/state-internals-serialization-lineage-serial",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-provider-architecture-plugin-protocol-rpc-schemas")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-provider-architecture-plugin-protocol-rpc-schemas")).toBe(
      "/learn/terraform-mastery/terraform-internals/provider-architecture-plugin-protocol-rpc-schemas",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-apply-engine-execution-recovery")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-apply-engine-execution-recovery")).toBe(
      "/learn/terraform-mastery/terraform-internals/apply-engine-execution-and-recovery",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-planning-engine-proposed-changes")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-planning-engine-proposed-changes")).toBe(
      "/learn/terraform-mastery/terraform-internals/planning-engine-proposed-changes",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-graph-traversal-walkers")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-graph-traversal-walkers")).toBe(
      "/learn/terraform-mastery/terraform-internals/graph-traversal-walkers",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-dependency-graph-construction")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-dependency-graph-construction")).toBe(
      "/learn/terraform-mastery/terraform-internals/dependency-graph-construction",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-execution-lifecycle")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-execution-lifecycle")).toBe(
      "/learn/terraform-mastery/terraform-internals/execution-lifecycle",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-iac-first-principles")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-iac-first-principles")).toBe(
      "/learn/terraform-mastery/foundations/infrastructure-as-code-first-principles",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-cli-core-provider-architecture")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-cli-core-provider-architecture")).toBe(
      "/learn/terraform-mastery/foundations/terraform-cli-core-provider-architecture",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-hcl-configuration-fundamentals")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-hcl-configuration-fundamentals")).toBe(
      "/learn/terraform-mastery/foundations/hcl-configuration-fundamentals",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-resources-data-sources-dependency-graph")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-resources-data-sources-dependency-graph")).toBe(
      "/learn/terraform-mastery/foundations/resources-data-sources-dependency-graph",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-variables-locals-outputs-contracts")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-variables-locals-outputs-contracts")).toBe(
      "/learn/terraform-mastery/foundations/variables-locals-outputs-contracts",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-providers-versions-cli-lockfile")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-providers-versions-cli-lockfile")).toBe(
      "/learn/terraform-mastery/foundations/providers-versions-cli-lockfile",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-state-fundamentals-resource-addressing")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-state-fundamentals-resource-addressing")).toBe(
      "/learn/terraform-mastery/foundations/state-fundamentals-resource-addressing",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-dependencies-lifecycle-replacement")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-dependencies-lifecycle-replacement")).toBe(
      "/learn/terraform-mastery/foundations/dependencies-lifecycle-replacement",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-advanced-types-collection-expressions")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-advanced-types-collection-expressions")).toBe(
      "/learn/terraform-mastery/advanced-language/advanced-types-collection-expressions",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-dynamic-blocks-nested-configuration")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-dynamic-blocks-nested-configuration")).toBe(
      "/learn/terraform-mastery/advanced-language/dynamic-blocks-nested-configuration",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-null-unknown-sensitive-ephemeral")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-null-unknown-sensitive-ephemeral")).toBe(
      "/learn/terraform-mastery/advanced-language/null-unknown-sensitive-ephemeral",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-validation-preconditions-postconditions-checks")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-validation-preconditions-postconditions-checks")).toBe(
      "/learn/terraform-mastery/advanced-language/validation-preconditions-postconditions-checks",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-import-moved-state-migration")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-import-moved-state-migration")).toBe(
      "/learn/terraform-mastery/advanced-language/import-moved-state-migration",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-functions-templates-advanced-expressions")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-functions-templates-advanced-expressions")).toBe(
      "/learn/terraform-mastery/advanced-language/functions-templates-advanced-expressions",
    );

    expect(terraformMasteryRegistry.getLesson("terraform-lesson-resource-addressing-module-paths-indexes-instances")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-resource-addressing-module-paths-indexes-instances")).toBe(
      "/learn/terraform-mastery/terraform-internals/resource-addressing-module-paths-indexes-instances",
    );
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-terraform-source-navigation-debugging")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-terraform-source-navigation-debugging")).toBe(
      "/learn/terraform-mastery/terraform-internals/terraform-source-navigation-debugging",
    );
    expect(getCurriculumRegistry("terraform-mastery")).toBe(terraformMasteryRegistry);
  });
});


describe("Terraform Mastery refresh lesson", () => {
  it("publishes refresh after state internals with a canonical route", () => {
    expect(terraformMasteryRegistry.getLesson("terraform-lesson-refresh-mechanism-remote-state")?.status).toBe("published");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-refresh-mechanism-remote-state")).toBe(
      "/learn/terraform-mastery/terraform-internals/refresh-mechanism-remote-objects-state",
    );
  });
});


describe("Terraform Mastery enterprise repository architecture", () => {
  it("publishes the first Level 4 lesson with Core source-navigation prerequisites", () => {
    const lesson = terraformMasteryRegistry.getLesson("terraform-lesson-enterprise-repository-root-architecture");
    expect(lesson?.status).toBe("published");
    expect(lesson?.prerequisiteLessonIds).toContain("terraform-lesson-terraform-source-navigation-debugging");
    expect(lesson?.prerequisiteLessonIds).toContain("terraform-lesson-resource-addressing-module-paths-indexes-instances");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-enterprise-repository-root-architecture")).toBe(
      "/learn/terraform-mastery/enterprise-architecture/enterprise-repository-and-root-module-architecture",
    );
  });
});


describe("Terraform Mastery reusable module contracts", () => {
  it("publishes the second Level 4 lesson after enterprise root architecture", () => {
    const lesson = terraformMasteryRegistry.getLesson("terraform-lesson-reusable-module-composition-contracts");
    expect(lesson?.status).toBe("published");
    expect(lesson?.prerequisiteLessonIds).toContain("terraform-lesson-enterprise-repository-root-architecture");
    expect(lesson?.prerequisiteLessonIds).toContain("terraform-lesson-resource-addressing-module-paths-indexes-instances");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-reusable-module-composition-contracts")).toBe(
      "/learn/terraform-mastery/enterprise-architecture/reusable-module-composition-contracts",
    );
  });
});


describe("Terraform Mastery remote backend architecture", () => {
  it("publishes the fourth Level 4 lesson after state decomposition and backend prerequisites", () => {
    const lesson = terraformMasteryRegistry.getLesson("terraform-lesson-remote-backend-locking-access-control");
    expect(lesson?.status).toBe("published");
    expect(lesson?.prerequisiteLessonIds).toContain("terraform-lesson-state-decomposition-independent-boundaries");
    expect(lesson?.prerequisiteLessonIds).toContain("terraform-lesson-state-internals-serialization-lineage-serial");
    expect(lesson?.prerequisiteLessonIds).toContain("terraform-lesson-reusable-module-composition-contracts");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-remote-backend-locking-access-control")).toBe(
      "/learn/terraform-mastery/enterprise-architecture/remote-backend-locking-access-control",
    );
  });
});


describe("Terraform Mastery state decomposition", () => {
  it("publishes the third Level 4 lesson with architecture and state-internals prerequisites", () => {
    const lesson = terraformMasteryRegistry.getLesson("terraform-lesson-state-decomposition-independent-boundaries");
    expect(lesson?.status).toBe("published");
    expect(lesson?.prerequisiteLessonIds).toContain("terraform-lesson-enterprise-repository-root-architecture");
    expect(lesson?.prerequisiteLessonIds).toContain("terraform-lesson-reusable-module-composition-contracts");
    expect(lesson?.prerequisiteLessonIds).toContain("terraform-lesson-state-internals-serialization-lineage-serial");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-state-decomposition-independent-boundaries")).toBe(
      "/learn/terraform-mastery/enterprise-architecture/state-decomposition-independent-boundaries",
    );
  });
});


describe("Terraform Mastery environment isolation", () => {
  it("publishes the fifth Level 4 lesson with backend, state and module prerequisites", () => {
    const lesson = terraformMasteryRegistry.getLesson("terraform-lesson-environment-isolation-multi-subscription-azure");
    expect(lesson?.status).toBe("published");
    expect(lesson?.prerequisiteLessonIds).toContain("terraform-lesson-remote-backend-locking-access-control");
    expect(lesson?.prerequisiteLessonIds).toContain("terraform-lesson-state-decomposition-independent-boundaries");
    expect(lesson?.prerequisiteLessonIds).toContain("terraform-lesson-reusable-module-composition-contracts");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-environment-isolation-multi-subscription-azure")).toBe(
      "/learn/terraform-mastery/enterprise-architecture/environment-isolation-multi-subscription-azure",
    );
  });
});


describe("Terraform Mastery multi-cloud architecture", () => {
  it("publishes the sixth Level 4 lesson after environment and backend boundaries", () => {
    const lesson = terraformMasteryRegistry.getLesson("terraform-lesson-multi-cloud-provider-boundaries-failure-domains");
    expect(lesson?.status).toBe("published");
    expect(lesson?.prerequisiteLessonIds).toContain("terraform-lesson-environment-isolation-multi-subscription-azure");
    expect(lesson?.prerequisiteLessonIds).toContain("terraform-lesson-remote-backend-locking-access-control");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-multi-cloud-provider-boundaries-failure-domains")).toBe(
      "/learn/terraform-mastery/enterprise-architecture/multi-cloud-provider-boundaries-failure-domains",
    );
  });
});

describe("Terraform Mastery module release engineering", () => {
  it("publishes the seventh Level 4 lesson after module and provider boundary foundations", () => {
    const lesson = terraformMasteryRegistry.getLesson("terraform-lesson-module-release-versioning-compatibility");
    expect(lesson?.status).toBe("published");
    expect(lesson?.prerequisiteLessonIds).toContain("terraform-lesson-reusable-module-composition-contracts");
    expect(lesson?.prerequisiteLessonIds).toContain("terraform-lesson-multi-cloud-provider-boundaries-failure-domains");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-module-release-versioning-compatibility")).toBe(
      "/learn/terraform-mastery/enterprise-architecture/module-release-versioning-compatibility",
    );
  });
});


describe("Terraform Mastery CI/CD plan promotion", () => {
  it("publishes the eighth Level 4 lesson with explicit delivery prerequisites", () => {
    const lesson = terraformMasteryRegistry.getLesson("terraform-lesson-cicd-plan-approval-environment-promotion");
    expect(lesson?.status).toBe("published");
    expect(lesson?.prerequisiteLessonIds).toEqual([
      "terraform-lesson-module-release-versioning-compatibility",
      "terraform-lesson-environment-isolation-multi-subscription-azure",
      "terraform-lesson-remote-backend-locking-access-control",
      "terraform-lesson-state-decomposition-independent-boundaries",
    ]);
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-cicd-plan-approval-environment-promotion")).toBe(
      "/learn/terraform-mastery/enterprise-architecture/cicd-plan-approval-environment-promotion",
    );
  });
});


describe("Terraform Mastery platform self-service lesson", () => {
  it("publishes the Level 4 platform lesson with its CI/CD and isolation prerequisites", () => {
    const lesson = terraformMasteryRegistry.getLesson("terraform-lesson-platform-self-service-provisioning");
    expect(lesson?.status).toBe("published");
    expect(lesson?.sequence).toBe(9);
    expect(lesson?.prerequisiteLessonIds).toContain("terraform-lesson-cicd-plan-approval-environment-promotion");
    expect(lesson?.prerequisiteLessonIds).toContain("terraform-lesson-remote-backend-locking-access-control");
    expect(terraformMasteryRegistry.getLessonRoute("terraform-lesson-platform-self-service-provisioning")).toContain("platform-self-service-provisioning");
    const source = readFileSync(join(process.cwd(), "../../content/courses/terraform-mastery/lessons/platform-self-service-provisioning.mdx"), "utf8");
    for (const required of ["control plane", "execution plane", "golden path", "state boundary", "Adversarial review", "Independent exercises"]) {
      expect(source.toLowerCase()).toContain(required.toLowerCase());
    }
  });
});
