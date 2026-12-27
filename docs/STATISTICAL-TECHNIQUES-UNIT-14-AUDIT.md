# Unit 14 teaching and mathematical audit

## Scope

This audit covers the two published Unit 14 lessons on cluster and multistage sampling. Existing lesson IDs, slugs, content paths, sequence and prerequisites are preserved.

## Teaching changes

- Added a complete unequal-first-stage-probability expansion example using unit-specific inverse-probability weights.
- Added a stage-by-stage checklist that distinguishes conditional inclusion probabilities from unconditional probabilities.
- Expanded the design-effect explanation to show why cluster size changes the amount of independent information.
- Compared two equal-nominal-size designs with different average cluster sizes.
- Added independent practice extensions with intermediate arithmetic and interpretation.
- Expanded the Unit 14 module description so its learning sequence and estimator choices are explicit.

## Mathematical checks

- Conditional inclusion probability: 0.4 × 0.5 × 0.2 = 0.04.
- Base weight: 1 / 0.04 = 25.
- Equal-probability expansion: (30 / 6) × 700 = 3,500.
- Unequal-probability expansion: 100 / 0.5 + 80 / 0.25 + 120 / 0.2 = 1,120.
- Design effect: 1 + (10 − 1) × 0.08 = 1.72.
- Effective sample size: 500 / 1.72 ≈ 290.70.
- For average cluster sizes 30 and 10 at correlation 0.05, approximate design effects are 2.45 and 1.45 respectively.

## Question provenance

The current Unit 14 bank has seven curriculum-extension questions and zero verified PYQ-derived questions. This gap is retained transparently. The official 2026 Statistics Paper II and Paper IV PDFs were checked for the term “cluster”; neither returned a direct cluster-sampling match. This limited search is not a claim that no related sampling concept appears anywhere in the complete five-year corpus. No question was relabelled as PYQ-derived.

## Remaining limitations

- The simplified design-effect formula assumes roughly equal cluster sizes and a simplified common within-cluster correlation.
- Final complex-survey variance requires a design-aware estimator that uses the actual stages, strata, clusters, weights and selection probabilities.
- The complete historical five-year source corpus still needs question-by-question verification.
- Course-wide calculator, formula-reference, visualisation, accessibility and responsive audits remain separate acceptance work.

## Validation

A dedicated Vitest file checks lesson depth and structure, stage-probability multiplication, base weights, equal- and unequal-probability expansion, design-effect calculations, prerequisites, question labels and prohibited learner-facing source identity. Full acceptance remains contingent on the exact-head CI gates.
