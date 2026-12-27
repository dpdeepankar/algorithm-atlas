# Unit 11 Teaching and Mathematical Audit

**Audit base:** `b9d67e706308fadda9ef8f76cb145f37a0ea34f0`  
**Standard:** `docs/STATISTICAL-TECHNIQUES-TEACHING-STANDARD.md`

## Scope

Reviewed both published Unit 11 lessons, the Unit 11 module description, manifest prerequisites, and all seven Unit 11 question-bank records on the audited main commit.

## Findings

- Lesson 1 separates common-cause and special-cause variation, control and specification limits, chart signals, and investigation discipline. It contains three worked examples and five independent questions.
- Lesson 2 covers X-bar/R, p/np/c/u chart selection, Cp/Cpk, and single acceptance plans. It contains four worked examples and six independent questions.
- The module description accurately distinguishes process stability, capability and lot acceptance.
- The prerequisite graph is ordered: Unit 11 foundations precede the applied chart/capability lesson. Both lessons depend on dispersion and distribution foundations.
- The question bank contains seven items: one PYQ-derived record and six curriculum extensions. Every record has worked solution steps and targeted remediation. The single PYQ-derived item retains two exact paper/session/question references.
- No learner-facing institutional or source-syllabus identity was found in either lesson.

## Mathematical spot checks

- X-bar/R example: grand mean 11, average range 2, X-bar limits 8.954 and 13.046, R limits 0 and 5.148.
- p-chart example: baseline fraction 0.02, standard error 0.014, UCL 0.062 and LCL truncated from -0.022 to 0.
- Capability example: Cp = 1.6667 and Cpk = 1.0, correctly showing that Cp ignores centring while Cpk uses the nearer specification edge.
- Acceptance rule: accept when observed defectives are at most c; reject when the count exceeds c.

## Gap and action

The published lessons are already substantive. The missing safeguard was a Unit 11-specific regression contract in the current test suite. This milestone adds that contract without rewriting stable lesson content or changing routes, IDs, prerequisites, question records or DSA behaviour.

The new tests enforce teaching structure, independent practice, numerical calculations, prerequisite order, question provenance and source-neutral learner copy. Browser validation remains part of the full PR CI gate.
