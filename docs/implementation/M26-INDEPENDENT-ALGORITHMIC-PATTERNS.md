# M26: Independent Algorithmic Patterns Curriculum

## Delivery

The independent index is `content/algorithmic-patterns/index.json`, version 1, with 20 stable AP-* records. It is deliberately separate from the 64-lesson DSA manifest: patterns are reusable solution templates, not another sequence of theory lessons.

## Coverage contract

Every pattern has recognition signals, a formal model, prerequisites, applicability, counterexamples, invariant/state, complexity, two worked examples, progressive practice and at least two links to published DSA theory lesson IDs.

The index covers two pointers; sliding windows; prefix sums and difference arrays; frequency maps; sorting/scanning; binary search boundaries and answer-space search; intervals/sweep line; monotonic stacks/queues; top-k and k-way merge; BFS/DFS state-space traversal; topological ordering; DSU; greedy/exchange; backtracking/pruning; DP across 1D, 2D, knapsack, subsequence and interval state families; divide and conquer; bit manipulation/bitmask; trie/prefix; KMP/string matching; and general string scanning.

## Product integration

- `/patterns` is an independent route.
- Primary navigation links to the pattern atlas.
- Search filters stable IDs, titles, recognition signals, formal models and applicability.
- Learner progress is stored in browser localStorage under a versioned key and is explicitly device-local.
- Each pattern links to its published theory lessons using the DSA module and lesson slugs.
- No new visualizer is introduced. Existing labs remain attached to their theory prerequisites.

## Validation

`apps/web/lib/patterns.test.ts` checks unique stable IDs, ordering, required theory fields, two examples, progressive practice, family coverage and published theory mappings. Playwright checks route rendering, search, progress persistence and theory navigation.

## Audit boundaries

Browser-local progress is not cross-device or account-synchronised. Pattern recognition is not a correctness proof. Complexity fields state broad bounds and must be interpreted with the model and preconditions in each record.

## Exact PR checkpoint

- Initial lint correction commit: `8eb646794bfc57927c6d0f9180e576d64c311519` (replaced synchronous effect-based local progress restoration with `useSyncExternalStore`).
- CI run `51223591955` failed in unit tests, not lint/typecheck. Exact failure: `lib/patterns.test.ts` found four records with fewer than three progressive-practice steps (`AP-PS-03`, `AP-BS-06`, `AP-MQ-08`, `AP-BM-17`).
- Added missing progressive practice steps to all four records. First content commit: `1a2fb5285c24605ddef61ff57e330561e23d1fb7`; completion commit: `8360010762f7e73a95238d0998953a698de78bf0`.
- Verified PR head: `6f0955a9bbaa22b100576bf441de01da64a6c824`; base main: `de3e7a17ebd23139d744302b329b5d92454c2827`.
- CI run `51232727702` completed with lint, typecheck, unit tests, production build and Playwright setup successful; 98 browser tests passed and the new pattern test failed due to an ambiguous locator: `getByLabel("Mastered")` matched both the progressbar and checkbox. Corrected the test to target `getByRole("checkbox", { name: "Mastered" })`.
- PR #46 remains open and unmerged. Re-run full CI on the corrected head; merge only after successful Playwright using the exact expected head SHA, then verify `merged_at`, squash SHA and main content.

- CI run `51242104427` on head `c16c0efe84dd3b3fe0ef2b8757c7516cbaefe7dd`: lint, typecheck, unit tests, production build and 98 browser tests passed; the pattern E2E failed at theory navigation because the same `Strings` accessible link appeared three times in the rendered theory links. Corrected the test to select the first exact-name theory link; this does not change application behavior.
- Corrective test commit: `d69821e62985508ad3ba6bcf8028475b3f3cfd04`. A fresh exact-head CI run is required before merge.
