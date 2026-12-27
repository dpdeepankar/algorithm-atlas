# Statistical Techniques Unit 13: Teaching and Mathematical Audit

## Scope

Reviewed both published Unit 13 lessons, their module sequence, prerequisite links and all seven Unit 13 question-bank records.

## Teaching findings

- The first lesson already contains three worked examples and six independent questions.
- The second lesson had three worked examples and six independent questions, but its explanation of why the stratified variance contributions are weighted and summed was too compressed.
- Expanded the second lesson with the variance derivation intuition, a fourth worked allocation example, distinctions between sampling variance and coverage/nonresponse/measurement error, and the single-observation-per-stratum edge case.
- Existing lesson IDs, slugs, content paths, order and prerequisite links are preserved.

## Verified June 2026 source correction

The official June 2026 paper was opened directly. Question 5 in the official paper asks for proportional and optimum allocation for two towns with population sizes 155 and 145, total sample size 50, and within-town standard deviations 3 and 5.

The previous Unit 13 item used unrelated town sizes and variability values while citing the same question number. That was a provenance mismatch. The item `st-u13-q03` has been replaced with a paraphrase of the verified question and a complete calculation.

Proportional allocation:
- A: 50(155/300) = 25.833; B: 50(145/300) = 24.167.
- A total-preserving integer allocation is 26 and 24.

Equal-cost optimum (Neyman) allocation:
- Weights: 155(3) = 465 and 145(5) = 725.
- Total weight: 1,190.
- Unrounded allocations: 19.538 and 30.462.
- A total-preserving integer allocation is 20 and 30.

The source reference remains `pyq-2026-jun`, Question 5, which is the June 2026 official paper already represented in the source registry. The learner-facing prompt contains no source identity.

## Remaining limitations

- The other Unit 13 PYQ references have not been re-audited against their original papers in this milestone.
- The course-wide question-bank provenance audit remains outstanding.
- Browser rendering, accessibility and responsive validation must be established by exact-head CI.
- No readiness/mastery tracking, learner telemetry or mock-exam mode is introduced.
