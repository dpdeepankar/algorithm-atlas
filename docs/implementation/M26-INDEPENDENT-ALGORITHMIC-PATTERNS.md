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

- PR #46 head before this documentation checkpoint: `ec09081034453cd5127e071d09a3e62ca441aa84`.
- The PR is open and mergeable; CI workflow run has not yet been returned by the Actions lookup.
- Do not merge until the exact final head has a successful complete CI run, including Playwright.
