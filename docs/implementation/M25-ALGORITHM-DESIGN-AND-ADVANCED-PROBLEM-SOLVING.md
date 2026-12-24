# M25: Algorithm Design and Advanced Problem Solving

## Objective

Author and publish AD01–AD12 after their manifest prerequisites exist. Lessons cover greedy design and proofs, backtracking, dynamic programming, string matching, range queries, amortized analysis, complexity classes, and integrated algorithm selection.

## Lesson coverage

- AD01 defines greedy state, safe choices, interval scheduling, and a counterexample separating fractional from 0/1 knapsack.
- AD02 proves exchange, stays-ahead, and MST cut arguments.
- AD03 models state-space search, reversible updates, and safe pruning.
- AD04 derives DP states and transitions with climbing-stairs and 0/1-knapsack examples.
- AD05 covers top-down memoization, cache-key completeness, and reachable-state evaluation.
- AD06 covers dependency ordering, tabulation, and loop-direction semantics.
- AD07 proves rolling-state storage reduction and states preconditions for advanced optimisations.
- AD08 derives the KMP prefix function, fallback invariant, and overlapping-match handling.
- AD09 compares prefix sums, Fenwick trees, and segment trees by update/query contract.
- AD10 proves amortized bounds with dynamic arrays and multipop stacks.
- AD11 defines P, NP, polynomial reductions, NP-hardness and NP-completeness without asserting P≠NP.
- AD12 provides an integrated decision, proof, complexity and adversarial-test framework.

## Manifest and prerequisite integrity

All 12 stable AD lesson records retain their pre-existing IDs, titles, paths and prerequisite edges. Their authored MDX files were created before status changed from draft to published. The manifest validator remains the authority for unknown prerequisites and cycles.

## Lab alignment

No new visualizer is introduced by M25. Existing M5.3 string-search lab is relevant to AD08; existing structures and graph labs remain linked from their earlier theory lessons. AD09 is taught through formal range-query models; a new lab is not required merely to make every lesson interactive.

## Validation changes

- Module 6 published lesson count: 12.
- Curriculum total: 64 lessons, all published, zero draft.
- Unit tests assert six module counts [12,10,12,9,9,12] and total 64.
- Content pipeline test checks 64 published, zero draft, and existence of authored MDX for every published record.
- Browser learner-progress expectation updated from 52 to 64.
- Exact PR #45 head `bd1e324e592dbcaea6677ea1c8221d5d33496fe5` passed CI run `51213794040` (lint, typecheck, unit tests, production build, Chromium and browser E2E). PR merged at `2026-12-23T01:55:17Z`; squash merge SHA `de3e7a17ebd23139d744302b329b5d92454c2827`. Main manifest independently verified: 64 published, 0 draft.

## Boundaries and known limitations

The lessons are theory-first and do not claim every topic has a dedicated interactive lab. Advanced range-query variants, specialised DP optimisations and complexity-theory proofs are scoped to the assumptions stated in each lesson; no unsupported generality is implied.
