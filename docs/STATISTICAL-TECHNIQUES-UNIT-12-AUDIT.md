# Unit 12 Teaching and Mathematical Audit

**Audit base:** `7b3f6346ed2794d9712e49419950f6ee12fc8baa`  
**Standard:** `docs/STATISTICAL-TECHNIQUES-TEACHING-STANDARD.md`

## Findings before rewrite

Both published Unit 12 lessons were materially below the required teaching standard.

- The simple-random-sampling lesson was approximately 718 words and compressed the sampling-frame definitions, estimator reasoning and finite-population correction into short sections.
- The systematic-sampling lesson was approximately 652 words and did not sufficiently explain non-integer intervals, circular selection, inclusion probabilities or why a random start does not remove periodicity.
- Both lessons had six practice prompts, but examples were brief and method-selection reasoning was underdeveloped.
- The module description named topics but did not make the learning progression or design-selection decisions sufficiently explicit.

## Changes in this milestone

- Rewrote both lessons while preserving their IDs, slugs, content paths, sequence and prerequisite links.
- Added three fully worked examples to each lesson, with data, method choice, formula, substitution, intermediate arithmetic, answer and interpretation.
- Expanded assumptions, frame defects, with/without-replacement distinctions, finite-population correction, systematic interval construction, periodicity and non-integer interval cautions.
- Added six independent questions with worked answers to each lesson.
- Rewrote the module description to explain the conceptual progression.
- Added Unit 12 regression tests for lesson depth, worked examples, practice, SRS/FPC arithmetic, systematic selection, prerequisites, question structure and prohibited learner-facing identity.

## Mathematical checks

- SRS mean: (2 + 5 + 8) / 3 = 5.
- Population total: 800 × ₹350 = ₹280,000.
- Estimated variance of mean under SRSWOR: (1 − 50/500) × 25/50 = 0.45; standard error ≈ 0.67082.
- FPC for N=100, n=25: √0.75 ≈ 0.86603.
- Systematic sample N=600, n=30, r=8: k=20; final selected position = 8 + 29×20 = 588.
- Systematic estimate: 9,800/70 = 140; 840×140 = 117,600.

## Question-bank and provenance limitation

The existing Unit 12 bank contains seven records, including records labelled PYQ-derived and curriculum-extension. This milestone preserves IDs and references. The official archive recheck confirms additional 2026 Statistics papers are now published, but the exact question-level mapping of every existing Unit 12 reference has not been independently revalidated in this run. No new PYQ-derived item or provenance claim was added. A source-corpus audit remains outstanding.

## Acceptance

This milestone is not complete until exact-head lint, typecheck, unit tests, production build and Playwright all pass. Browser rendering of both rewritten lessons and course-wide accessibility checks remain part of the required validation.
