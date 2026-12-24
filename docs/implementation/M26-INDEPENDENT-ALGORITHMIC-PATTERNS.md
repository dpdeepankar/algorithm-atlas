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

## Verified merge and final audit (2026-12-23)

- PR #46 merged at `2026-12-23T05:15:08Z`; exact PR head `db7d37b30267b772bd5ea1911b65333113fee1e0`; squash merge SHA `5765ba7abe1e7c7b15b76e6c08380a034a13748e`.
- PR CI run `51251332051` completed successfully. Dependency install, lint, typecheck, unit tests, production build, Playwright setup, Chromium install and browser E2E all passed.
- Main push CI run `51254413188` completed successfully; its validation job and every listed step, including browser E2E, passed.
- Main DSA manifest audit: 64 lesson records, 64 published, 0 drafts; module counts `[12,10,12,9,9,12]`; zero missing prerequisite IDs; prerequisite graph acyclic; all 64 published `contentPath` entries resolve to blobs in the main Git tree.
- Pattern index audit: 20 records, 20 unique stable IDs; every record has all required teaching fields, exactly two worked examples, at least three progressive practice steps, and at least two references to published DSA lessons. No invalid theory IDs.
- The merged PR adds `/patterns`, primary navigation, client-side search, versioned browser-local progress, registry tests and Playwright coverage. Existing labs are reused through theory links; no duplicate visualizers were added.
- The CI history includes earlier unit-test and Playwright locator failures. They were corrected on the same feature branch; the final exact-head PR run and main push run both passed.

## Known boundaries

- Progress is local to one browser/device and is not account-synchronised.
- Pattern recognition is a hypothesis, not a correctness proof; users must establish invariants and preconditions.
- The final audit validates manifest references and authored-file presence. It does not substitute for a human mathematical review of every lesson's pedagogical depth.


## Semantic mapping audit follow-up (2026-12-23)

A deeper semantic audit found that resolving to a published lesson ID was not sufficient evidence that a theory link was relevant. Corrected the AP-BS-06, AP-MQ-08, AP-TK-09, AP-GT-10, AP-TO-11 and AP-TR-18 mappings to the actual searching, stack/queue, heap/priority-queue, BFS/DFS, DAG/topological-sort, and string/trie lessons respectively. Added an exact mapping regression test and a uniqueness assertion so duplicate theory IDs cannot silently pass.

AP-BM-17 now links to mathematical foundations and DP optimisation as prerequisite context, but explicitly states that the 64-lesson core does not yet include a dedicated bitwise-operations/bit-tricks lesson. This is a known coverage gap, not a claim of complete theory coverage.

The main Git tree contains 66 DSA lesson MDX files while the manifest references 64. All 64 manifest content paths exist and are unique. Two additional files, `f03-asymptotic-analysis.mdx` and `f05-correctness-and-invariants.mdx`, are unreferenced legacy candidates; they were not deleted as part of this non-destructive audit. The 64 manifest-backed lessons were structurally reviewed for instructional sections, worked reasoning, practice/assessment and supporting references. This is not a substitute for a full human mathematical proofread.
