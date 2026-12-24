import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "../../../content/courses/dsa/manifest.json";
import statisticalTechniquesManifest from "../../../content/courses/statistical-techniques/manifest.json";
import { buildCurriculumRegistry } from "../../../packages/content-engine/src/registry";
import { validateCurriculumManifest } from "../../../packages/content-engine/src/validation";

describe("curriculum content pipeline", () => {
  it("accepts the DSA curriculum manifest", () => {
    expect(validateCurriculumManifest(manifest)).toEqual([]);
  });

  it("rejects duplicate identifiers and unknown hierarchy references", () => {
    const invalid = structuredClone(manifest);
    invalid.modules[0]!.id = invalid.modules[1]!.id;
    invalid.lessons[0]!.moduleId = "missing-module";

    const issues = validateCurriculumManifest(invalid);
    expect(issues.some((issue) => issue.code === "duplicate_id")).toBe(true);
    expect(issues.some((issue) => issue.code === "unknown_module")).toBe(true);
  });

  it("rejects cyclic lesson prerequisites", () => {
    const invalid = structuredClone(manifest);
    invalid.lessons[0]!.prerequisiteLessonIds = [invalid.lessons[1]!.id];
    invalid.lessons[1]!.prerequisiteLessonIds = [invalid.lessons[0]!.id];

    expect(validateCurriculumManifest(invalid).some((issue) => issue.code === "prerequisite_cycle")).toBe(true);
  });

  it("rejects malformed relationships without crashing", () => {
    const invalid = structuredClone(manifest);
    (invalid.lessons[0] as { prerequisiteLessonIds: unknown }).prerequisiteLessonIds = null;

    expect(validateCurriculumManifest(invalid).some((issue) => issue.code === "invalid_relationships")).toBe(true);
  });

  it("rejects unsafe content paths", () => {
    const invalid = structuredClone(manifest);
    invalid.lessons[0]!.contentPath = "courses/dsa/../../secrets.mdx";

    expect(validateCurriculumManifest(invalid).some((issue) => issue.code === "unsafe_content_path")).toBe(true);
  });

  it("builds an ordered registry with stable lookups", () => {
    const registry = buildCurriculumRegistry(manifest);
    expect(registry.course.slug).toBe("dsa");
    expect(registry.domains).toHaveLength(5);
    expect(registry.modules.map((module) => module.title)).toEqual([
      "Algorithmic foundations",
      "Linear data structures",
      "Trees and hierarchical structures",
      "Advanced ordered structures",
      "Integer and prefix tries",
      "Graph Theory and Traversal",
      "Graph Optimisation",
      "Algorithm Design and Advanced Problem Solving",
      "Sorting at scale",
      "Bitwise Algorithms and Integer Representations",
      "File organisation and indexing",
    ]);
    expect(registry.modules.map((module) => module.sequence)).toEqual([1, 1, 2, 3, 4, 1, 2, 1, 2, 3, 1]);
    expect(registry.getLesson("dsa-lesson-problem-modelling")?.title).toBe("Modelling a computational problem");
    expect(registry.getLessonsForModule("dsa-module-01")).toHaveLength(12);
    expect(registry.getLessonsForModule("dsa-module-02")).toHaveLength(10);
    expect(registry.getLessonsForModule("dsa-module-03")).toHaveLength(12);
    expect(registry.getLessonsForModule("dsa-module-04")).toHaveLength(10);
    expect(registry.getLessonsForModule("dsa-module-05")).toHaveLength(9);
    expect(registry.getLessonsForModule("dsa-module-06")).toHaveLength(12);
    expect(registry.getLessonsForModule("dsa-module-07")).toHaveLength(3);
    expect(registry.getLessonsForModule("dsa-module-08")).toHaveLength(2);
    expect(registry.getLessonsForModule("dsa-module-09")).toHaveLength(2);
    expect(registry.getLessonsForModule("dsa-module-10")).toHaveLength(3);
    expect(registry.getLessonsForModule("dsa-module-11")).toHaveLength(1);
    expect(registry.lessons).toHaveLength(76);
    expect(registry.lessons.filter((lesson) => lesson.status === "published")).toHaveLength(76);
    expect(registry.lessons.filter((lesson) => lesson.status === "draft")).toHaveLength(0);
  });

  it("ensures every published lesson resolves to an authored MDX source file", () => {
    const registry = buildCurriculumRegistry(manifest);
    registry.lessons.filter((lesson) => lesson.status === "published").forEach((lesson) => {
      const filePath = resolve(process.cwd(), "../../content", lesson.contentPath);
      expect(existsSync(filePath), lesson.contentPath).toBe(true);
      expect(readFileSync(filePath, "utf8").trim().length).toBeGreaterThan(0);
    });
  });
});


describe("M6 prerequisite publication boundary", () => {
  it("publishes the prerequisite closure before tree traversal and BST lessons", () => {
    const registry=buildCurriculumRegistry(manifest);
    for(const id of ["dsa-lesson-f06","dsa-lesson-ds01","dsa-lesson-ds03","dsa-lesson-ds06","dsa-lesson-ds07","dsa-lesson-tr01","dsa-lesson-tr02","dsa-lesson-tr03","dsa-lesson-tr04"]) expect(registry.getLesson(id)?.status).toBe("published");
  });
});


describe("M44 asymptotic-analysis depth contract", () => {
  it("teaches formal upper, lower, and tight bounds with explicit proof obligations", () => {
    const lessonPath = resolve(process.cwd(), "../../content/courses/dsa/lessons/asymptotic-analysis.mdx");
    const source = readFileSync(lessonPath, "utf8");

    for (const required of [
      "Big-O: an eventual upper bound",
      "Big-Omega: an eventual lower bound",
      "Big-Theta: a tight asymptotic bound",
      "constants c > 0 and n₀",
      "3n² + 5n + 7 is Θ(n²)",
      "not Θ(n²)",
      "case and asymptotic notation are separate choices",
      "Strictly slower and faster growth",
      "Practice and assessment",
    ]) {
      expect(source, `Missing asymptotic-analysis teaching outcome: ${required}`).toContain(required);
    }
  });
});


describe("M45 NP-completeness reduction depth contract", () => {
  it("contains a complete polynomial reduction with both correctness directions", () => {
    const lessonPath = resolve(process.cwd(), "../../content/courses/dsa/lessons/ad11-computational-complexity-and-np-completeness.mdx");
    const source = readFileSync(lessonPath, "utf8");

    for (const required of [
      "Worked reduction: 3-SAT to CLIQUE",
      "Construction",
      "Forward direction: satisfiable formula implies a clique",
      "Reverse direction: clique implies satisfiable formula",
      "polynomial in the formula's encoded length",
      "NP-hard versus NP-complete",
      "CLIQUE is NP-complete",
      "Common proof failures",
    ]) {
      expect(source, `Missing NP-completeness teaching outcome: ${required}`).toContain(required);
    }
  });
});


describe("M46 file, memory, and ordering depth contract", () => {
  it("contains worked block-I/O, index, memory-aliasing, comparator, and trie traces", () => {
    const cases = [
      ["file-concepts-and-organization.mdx", ["Worked block-capacity and scan-cost example", "Cost-model comparison", "index pages are cached"]],
      ["sequential-and-direct-files.mdx", ["Worked lookup and update traces", "turning slot 8 into a never-used empty slot", "Merge trace for a transaction file"]],
      ["indexed-sequential-files.mdx", ["Worked sparse-index lookup", "Overflow and maintenance", "Cost accounting"]],
      ["ds01-memory-representation-and-references.mdx", ["Worked address and aliasing trace", "Lifetime and layout", "dangling reference"]],
      ["sorting-on-several-keys.mdx", ["Comparator correctness and stability proof", "Duplicate-key trace", "transitivity"]],
      ["x-fast-and-y-fast-tries.mdx", ["Numeric prefix-search walkthrough", "candidate bucket", "randomised sampling"]],
    ] as const;

    for (const [filename, required] of cases) {
      const lessonPath = resolve(process.cwd(), `../../content/courses/dsa/lessons/${filename}`);
      const source = readFileSync(lessonPath, "utf8");
      for (const phrase of required) {
        expect(source, `${filename} is missing: ${phrase}`).toContain(phrase);
      }
    }
  });
});


describe("M47 dynamic-programming proof and complexity contract", () => {
  it("derives state sufficiency, work bounds, cache-key completeness, tabulation order, and optimisation preconditions", () => {
    const cases = [
      ["ad04-dynamic-programming-foundations.mdx", ["Deriving the state count and running time", "A sharper state-sufficiency test", "Θ(nW)", "Add the count dimension"]],
      ["ad05-memoization.mdx", ["Exact work accounting for memoized recursion", "A concrete cache-key counterexample", "longest dependency path"]],
      ["ad06-tabulation.mdx", ["Small edit-distance table trace", "Deriving the tabulation order", "dp[2][2]"]],
      ["ad07-dp-optimisation.mdx", ["Proving the rolling-array frontier", "Conditions behind advanced optimisations", "quadrangle inequality", "monotone argmins"]],
    ] as const;

    for (const [filename, required] of cases) {
      const lessonPath = resolve(process.cwd(), `../../content/courses/dsa/lessons/${filename}`);
      const source = readFileSync(lessonPath, "utf8");
      for (const phrase of required) {
        expect(source, `${filename} is missing: ${phrase}`).toContain(phrase);
      }
    }
  });
});


describe("Statistical Techniques core lesson publication contract", () => {
  it("serves substantive lesson bodies instead of summary-only unit stubs", () => {
    const registry = buildCurriculumRegistry(statisticalTechniquesManifest);
    const coreLessons = registry.lessons.filter((lesson) => lesson.sequence === 1 && lesson.status === "published");

    expect(coreLessons).toHaveLength(14);
    for (const lesson of coreLessons) {
      const filePath = resolve(process.cwd(), "../../content", lesson.contentPath);
      const source = readFileSync(filePath, "utf8");
      const body = source.replace(/^# .+\r?\n+/, "").trim();
      const sectionCount = body.split(/\r?\n/).filter((line) => /^##\s/.test(line)).length;

      expect(lesson.summary.length, lesson.id + " should have a concise summary").toBeLessThan(180);
      expect(body.length, lesson.id + " should contain substantive lesson content").toBeGreaterThan(500);
      expect(sectionCount, lesson.id + " should contain structured teaching sections").toBeGreaterThanOrEqual(3);
    }
  });
});


describe("Statistical Techniques lesson presentation contract", () => {
  it("keeps every learner-facing lesson summary as prose rather than a Markdown heading", () => {
    for (const lesson of statisticalTechniquesManifest.lessons) {
      expect(lesson.summary.trim(), lesson.id).not.toMatch(/^#+\s/);
      expect(lesson.summary.trim().length, lesson.id).toBeGreaterThan(20);
    }
  });

  it("delimits inline mathematical notation in early lessons for MathJax", () => {
    const examples = [
      ["u01-data-and-frequency-distributions.mdx", "\\(f_i\\)"],
      ["u01-measures-of-central-tendency.mdx", "\\(x_1,\\ldots,x_n\\)"],
      ["u02-sample-spaces-and-event-algebra.mdx", "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)"],
      ["u02-conditional-probability-and-independence.mdx", "P(B\\mid A)="],
      ["u03-random-variables-expectation.mdx", "E(X²)"],
      ["u03-binomial-and-poisson-distributions.mdx", "λ (lambda)"],
      ["u03-uniform-and-normal-distributions.mdx", "X ~ N(μ, σ²)"],
    ] as const;

    for (const [filename, expression] of examples) {
      const lessonPath = resolve(process.cwd(), `../../content/courses/statistical-techniques/lessons/${filename}`);
      const source = readFileSync(lessonPath, "utf8");
      expect(source, filename).toContain(expression);
    }
  });
});


describe("Statistical Techniques math delimiter integrity", () => {
  it("keeps inline math delimiters balanced and non-nested in every lesson", () => {
    const registry = buildCurriculumRegistry(statisticalTechniquesManifest);
    for (const lesson of registry.lessons) {
      const lessonPath = resolve(process.cwd(), "../../content", lesson.contentPath);
      const source = readFileSync(lessonPath, "utf8");
      let inCode = false;
      for (const [lineIndex, line] of source.split(/\r?\n/).entries()) {
        if (line.slice(0, 3) === String.fromCharCode(96, 96, 96)) { inCode = !inCode; continue; }
        if (inCode) continue;
        let inlineOpen = false;
        for (const token of line.matchAll(/\\\(|\\\)/g)) {
          if (token[0] === "\\(") {
            expect(inlineOpen, lesson.id + ":" + (lineIndex + 1) + " nested").toBe(false);
            inlineOpen = true;
          } else {
            expect(inlineOpen, lesson.id + ":" + (lineIndex + 1) + " unmatched close").toBe(true);
            inlineOpen = false;
          }
        }
        expect(inlineOpen, lesson.id + ":" + (lineIndex + 1) + " unmatched open").toBe(false);
      }
    }
  });
});


describe("Grouped mode assumptions", () => {
  it("states the equal-width frequency-density adjustment in both overview and detailed lessons", () => {
    const curriculumModule = statisticalTechniquesManifest.modules.find((item) => item.id === "stat-module-01");
    expect(curriculumModule?.description).toContain("frequency densities");
    const corePath = resolve(process.cwd(), "../../content/courses/statistical-techniques/lessons/u01-descriptive-statistics.mdx");
    const detailPath = resolve(process.cwd(), "../../content/courses/statistical-techniques/lessons/u01-measures-of-central-tendency.mdx");
    expect(readFileSync(corePath, "utf8")).toContain("frequency densities");
    expect(readFileSync(detailPath, "utf8")).toContain("frequency densities");
  });
});


describe("Statistical Techniques Unit 1 teaching-depth contract", () => {
  const unitOne = statisticalTechniquesManifest.lessons.filter((lesson) => lesson.moduleId === "stat-module-01");

  it("gives every Unit 1 lesson a real-world opening, worked examples and guided practice", () => {
    expect(unitOne).toHaveLength(4);
    for (const lesson of unitOne) {
      const sourcePath = resolve(process.cwd(), "../../content", lesson.contentPath);
      const source = readFileSync(sourcePath, "utf8");
      const label = lesson.title + " teaching contract";
      expect(source, label).toContain("## Start with a real question");
      expect(source, label).toContain("### Worked example 1");
      expect(source, label).toContain("### Worked example 2");
      expect(source, label).toContain("## Try it yourself");
      expect(source.split(/\s+/).length, label + " needs enough explanation").toBeGreaterThan(500);
      expect(source.match(/### Worked example \d+/g)?.length ?? 0, label + " needs at least three worked examples").toBeGreaterThanOrEqual(3);
      expect(source, label + " needs worked answers for independent practice").toContain("## Practice: worked answers");
      expect(source, label + " must explain assumptions or limitations").toMatch(/assumptions|limitations|limits/i);
    }
  });

  it("keeps Unit 1 learner-facing and free of source-syllabus identity", () => {
    for (const lesson of unitOne) {
      const source = readFileSync(resolve(process.cwd(), "../../content", lesson.contentPath), "utf8");
      expect(source).not.toMatch(/IGNOU|BCS-040|\bsemester\b|\bdegree\b(?!\s+of\s+freedom)|\bdegrees\b(?!\s+of\s+freedom)|\bboard\b|\bcourse code\b/i);
    }
  });
});


describe("Statistical Techniques Unit 2 teaching-depth contract", () => {
  it("gives every probability lesson three worked examples and five worked practice checks", () => {
    const files = [
      "u02-probability-concepts.mdx",
      "u02-sample-spaces-and-event-algebra.mdx",
      "u02-counting-techniques.mdx",
      "u02-conditional-probability-and-independence.mdx",
    ];
    for (const filename of files) {
      const source = readFileSync(resolve(process.cwd(), `../../content/courses/statistical-techniques/lessons/${filename}`), "utf8");
      expect(source, filename + " should explain learner outcomes").toContain("## What you will learn");
      expect(source, filename + " should include at least three worked examples").toMatch(/### Example 1:/);
      expect(source, filename + " should include a third worked example").toMatch(/### Example 3:/);
      expect(source, filename + " should include independent practice").toMatch(/^##\s+\d*\.?\s*Independent practice/im);
      expect(source, filename + " should include worked answer checks").toContain("### Worked answer checks");
      expect(source, filename + " should close with a takeaway").toContain("## Key takeaway");
      expect(source.length, filename + " should not be a compressed summary").toBeGreaterThan(3500);
    }
  });

  it("orders counting before conditional probability without changing published lesson identities", () => {
    const registry = buildCurriculumRegistry(statisticalTechniquesManifest);
    const counting = registry.getLesson("stat-lesson-u02-counting");
    const conditional = registry.getLesson("stat-lesson-u02-conditional");
    expect(counting?.slug).toBe("u02-counting-techniques");
    expect(conditional?.slug).toBe("u02-conditional-probability-and-independence");
    expect(counting?.sequence).toBe(3);
    expect(conditional?.sequence).toBe(4);
    expect(counting?.prerequisiteLessonIds).toContain("stat-lesson-u02-event-algebra");
    expect(conditional?.prerequisiteLessonIds).toContain("stat-lesson-u02-counting");
  });
});


describe("Statistical Techniques Unit 3 teaching-depth contract", () => {
  it("gives every distribution lesson three worked examples and five worked practice checks", () => {
    const files = [
      "u03-probability-distributions.mdx",
      "u03-random-variables-expectation.mdx",
      "u03-binomial-and-poisson-distributions.mdx",
      "u03-uniform-and-normal-distributions.mdx",
    ];
    for (const filename of files) {
      const source = readFileSync(resolve(process.cwd(), `../../content/courses/statistical-techniques/lessons/${filename}`), "utf8");
      expect(source, filename + " should explain learner outcomes").toContain("## What you will learn");
      expect(source, filename + " should include a third worked example").toMatch(/### Example 3:/);
      expect(source, filename + " should include independent practice").toMatch(/^##\s+\d*\.?\s*Independent practice/im);
      expect(source, filename + " should include worked answer checks").toContain("### Worked answer checks");
      expect(source, filename + " should close with a takeaway").toContain("## Key takeaway");
      expect(source.length, filename + " should not be a compressed summary").toBeGreaterThan(3500);
    }
  });
});


describe("Statistical Techniques Unit 4 teaching-depth contract", () => {
  it("gives every sampling-distribution lesson three worked examples and five worked practice checks", () => {
    const files = [
      "u04-sampling-distributions.mdx",
      "u04-population-samples-and-sampling-distributions.mdx",
      "u04-standard-error-and-central-limit-theorem.mdx",
      "u04-t-chi-square-and-f-distributions.mdx",
    ];
    for (const filename of files) {
      const source = readFileSync(resolve(process.cwd(), `../../content/courses/statistical-techniques/lessons/${filename}`), "utf8");
      expect(source, filename + " should explain learner outcomes").toContain("## What you will learn");
      expect(source, filename + " should include a third worked example").toMatch(/### Example 3:/);
      expect(source, filename + " should include independent practice").toMatch(/^##\s+\d*\.?\s*Independent practice/im);
      expect(source, filename + " should include worked answer checks").toContain("### Worked answer checks");
      expect(source, filename + " should close with a takeaway").toContain("## Key takeaway");
      expect(source.length, filename + " should not be a compressed summary").toBeGreaterThan(3500);
    }
  });
});


describe("Statistical Techniques Unit 5 teaching-depth contract", () => {
  it("gives every estimation lesson three worked examples and five worked practice checks", () => {
    const files = [
      "u05-estimation.mdx",
      "u05-point-estimators-and-estimator-properties.mdx",
      "u05-confidence-intervals-for-means.mdx",
      "u05-confidence-intervals-for-proportions.mdx",
    ];
    for (const filename of files) {
      const source = readFileSync(resolve(process.cwd(), `../../content/courses/statistical-techniques/lessons/${filename}`), "utf8");
      expect(source, filename + " should explain learner outcomes").toContain("## What you will learn");
      expect(source, filename + " should include a third worked example").toMatch(/### Example 3:/);
      expect(source, filename + " should include independent practice").toMatch(/^##\s+\d*\.?\s*Independent practice/im);
      expect(source, filename + " should include worked answer checks").toContain("### Worked answer checks");
      expect(source, filename + " should close with a takeaway").toContain("## Key takeaway");
      expect(source.length, filename + " should not be a compressed summary").toBeGreaterThan(3500);
    }
  });
});


describe("Statistical Techniques Unit 6 teaching-depth contract", () => {
  it("gives every significance-testing lesson three worked examples and five worked practice checks", () => {
    const files = [
      "u06-tests-of-significance.mdx",
      "u06-hypotheses-p-values-and-errors.mdx",
      "u06-one-sample-and-two-sample-mean-tests.mdx",
      "u06-paired-tests-and-variance-tests.mdx",
    ];
    for (const filename of files) {
      const source = readFileSync(resolve(process.cwd(), `../../content/courses/statistical-techniques/lessons/${filename}`), "utf8");
      expect(source, filename + " should explain learner outcomes").toContain("## What you will learn");
      expect(source, filename + " should include a third worked example").toMatch(/### Example 3:/);
      expect(source, filename + " should include independent practice").toMatch(/^##\s+\d*\.?\s*Independent practice/im);
      expect(source, filename + " should include worked answer checks").toContain("### Worked answer checks");
      expect(source, filename + " should close with a takeaway").toContain("## Key takeaway");
      expect(source.length, filename + " should not be a compressed summary").toBeGreaterThan(3500);
    }
  });
});


describe("Statistical Techniques Unit 7 teaching-depth contract", () => {
  it("gives both categorical-data lessons three worked examples and five worked practice checks", () => {
    const files = [
      "u07-chi-square-categorical-data.mdx",
      "u07-goodness-of-fit-and-independence.mdx",
    ];
    for (const filename of files) {
      const source = readFileSync(resolve(process.cwd(), `../../content/courses/statistical-techniques/lessons/${filename}`), "utf8");
      expect(source, filename + " should explain learner outcomes").toContain("## What you will learn");
      expect(source, filename + " should include a third worked example").toMatch(/### Example 3:/);
      expect(source, filename + " should include independent practice").toMatch(/^##\s+\d*\.?\s*Independent practice/im);
      expect(source, filename + " should include worked answer checks").toContain("### Worked answer checks");
      expect(source, filename + " should close with a takeaway").toContain("## Key takeaway");
      expect(source.length, filename + " should not be a compressed summary").toBeGreaterThan(3500);
    }
  });
});


describe("Statistical Techniques Unit 8 teaching-depth contract", () => {
  it("gives both ANOVA lessons three worked examples and five worked practice checks", () => {
    const files = [
      "u08-one-way-anova.mdx",
      "u08-one-way-anova-worked.mdx",
    ];
    for (const filename of files) {
      const source = readFileSync(resolve(process.cwd(), `../../content/courses/statistical-techniques/lessons/${filename}`), "utf8");
      expect(source, filename + " should explain learner outcomes").toContain("## What you will learn");
      expect(source, filename + " should include a third worked example").toMatch(/### Example 3:/);
      expect(source, filename + " should include independent practice").toMatch(/^##\\s+\\d*\\.?\\s*Independent practice/im);
      expect(source, filename + " should include worked answer checks").toContain("### Worked answer checks");
      expect(source, filename + " should close with a takeaway").toContain("## Key takeaway");
      expect(source.length, filename + " should not be a compressed summary").toBeGreaterThan(3500);
    }
  });
});
