# M41 Practical Coverage Audit

**Baseline:** M40 merge `30745fb6121c697f7e82cb773c2548919288c1d0`  
**Scope:** the 19 practicals registered by `content/courses/dsa/lab-manifest.json`, their canonical theory references, the lab catalog and the dynamic lab route.  
**Status:** the M41 registry and route-closure audit was implemented against 19 entries. M42 subsequently added the dynamic-programming practical, bringing the current manifest to 20. Detailed interaction, accessibility and algorithm-semantic review remains in progress.

## Registry and route findings

- The M41 baseline registered 19 practicals. The current canonical DSA lab manifest registers 20 after M42 added `dynamic-programming`.
- Each registered `labPath` resolves to an identifier in `apps/web/lib/lab-catalog.ts`.
- The dynamic route `apps/web/app/labs/[algorithm]/page.tsx` generates static parameters from the lab catalog and dispatches specialised components where available, with the generic array algorithm visualizer as the fallback for supported sorting/searching algorithms.
- All 20 current registered practicals have at least one canonical published theory lesson reference.
- The independent lab catalog contains additional algorithm visualizers beyond the 19 manifest practicals. Those are routeable catalog entries, not silently counted as registered practicals.
- Seven historical lab IDs resolve through compatibility aliases. They are not duplicate learner-facing catalog entries.
- All 20 current manifest entries use `status: in-progress`. This audit does not relabel them as complete merely because a route exists.

A regression test in `apps/web/lib/lab-catalog.test.ts` now checks unique practical IDs and routes, route-to-catalog resolution, published theory-reference closure, and the historical alias contract. This prevents a practical from becoming a dead link or referencing a missing/unpublished lesson during future curriculum edits.

## Registered practical inventory

| Practical ID | Canonical route | Theory references |
|---|---|---|
| `array-memory` | `/labs/array-memory` | Memory representation; arrays |
| `complexity-analysis` | `/labs/complexity-analysis` | Time/space complexity; asymptotic analysis |
| `list-representations` | `/labs/list-representations` | Linked-list representations |
| `skip-list-operations` | `/labs/skip-list` | Skip lists |
| `stack-implementations` | `/labs/stack-implementations` | Stack ADT |
| `queue-implementations` | `/labs/queue-implementations` | Queue ADT; tree/queue application |
| `tree-traversals` | `/labs/tree-traversals` | Binary-tree traversal foundations |
| `scapegoat-tree` | `/labs/scapegoat-tree` | Scapegoat trees |
| `binary-trie` | `/labs/binary-trie` | Binary tries |
| `searching` | `/labs/linear-search` | Searching algorithms |
| `sorting` | `/labs/quick-sort` | Sorting fundamentals; elementary and efficient sorting |
| `multi-key-sorting` | `/labs/multi-key-sorting` | Multi-key sorting |
| `external-sorting` | `/labs/external-sorting` | External sorting |
| `hash-tables` | `/labs/hash-table` | Hash-table foundations and collision strategies |
| `graphs` | `/labs/breadth-first-search` | Graph traversal; connectivity/SCC |
| `shortest-paths` | `/labs/dijkstra` | Shortest-path algorithms |
| `minimum-spanning-trees` | `/labs/minimum-spanning-tree` | Minimum-spanning-tree algorithms |
| `file-organization` | `/labs/file-organization` | File concepts; sequential/direct; indexed-sequential files |
| `bit-manipulation` | `/labs/bit-manipulation` | Bit manipulation |
| `dynamic-programming` | `/labs/dynamic-programming` | DP foundations; memoization; tabulation; optimisation |

## Functional and teaching-quality observations

The first component pass confirms that registered routes use interactive state models or deterministic algorithm traces. Several components expose manual step/back/replay controls, while some additionally support timed playback. The visualisers are teaching tools, not execution sandboxes: C implementation tasks shown in some practicals are learner exercises and are not executed by the application.

The following remain explicit review items rather than assumed successes:

1. Exercise every operation mode against empty, singleton, duplicate, boundary, overflow/underflow, missing-key and malformed-input cases.
2. Verify each displayed metric against the trace engine's definition; distinguish cumulative counters from per-event counters.
3. Verify playback reset, input changes during playback, deterministic replay and state snapshots.
4. Review small-screen overflow and keyboard/screen-reader interaction for every specialised component.
5. Verify that each lab teaches the registered lesson outcomes rather than merely sharing a topic label.
6. Inspect the unregistered catalog entries and decide whether they are intentionally supplemental or should be registered as practicals. Do not inflate the 20-practical count.

## Curriculum gap candidates

- M42 closed the previously identified DP practical gap by pairing the dynamic-programming lab with the expanded AD04–AD07 theory sequence. The new route is registered but remains `in-progress` pending the same interaction, correctness, accessibility and responsive review required for every practical.
- The current registry-to-route test proves existence and theory-reference closure, not that the practical is pedagogically complete or technically correct.
- A route can be present while its manifest status remains `in-progress`. Status semantics need a deliberate definition and evidence-based completion criteria before changing values.

## M41 acceptance criteria

- All 20 current registered routes resolve and remain statically discoverable.
- Every registered practical references published canonical theory.
- Every interactive mode has tests for normal, boundary and invalid states.
- Trace snapshots and playback controls remain deterministic and reversible where promised.
- Accessibility and responsive behaviour are checked on every registered route.
- Practical outcomes map to theory outcomes; any missing theory is completed first or in the same paired milestone.
- No lesson IDs, practical IDs, routes, progress keys or compatibility aliases are broken.
- No status is marked complete without passing its explicit acceptance criteria.


## M48 registry reconciliation

The M41 inventory is retained as a historical 19-practical baseline. M42 added `dynamic-programming` at `/labs/dynamic-programming`, linked to the four published canonical lessons AD04–AD07. The current registry therefore contains 20 practicals. This is a count correction, not a completion claim: every current practical remains `in-progress` until its interaction modes, trace semantics, edge cases, keyboard/screen-reader behaviour and responsive layout are verified. The registry regression test now asserts the current count of 20 in addition to uniqueness, route closure and published-theory linkage.


## M49 registered-route browser smoke audit

M49 adds a Playwright smoke test that visits each of the 20 routes in the canonical practical manifest and asserts that the route renders a visible, non-empty primary heading. The test also captures uncaught browser page errors across the route sweep. This closes a specific gap in the prior registry test: catalog resolution and static parameter generation do not prove that the rendered route can mount its selected practical component.

This is deliberately a route/render smoke gate, not a claim that every interaction mode, algorithm trace, accessibility path, or responsive state has been fully audited. All practical statuses remain `in-progress`. A successful route sweep is necessary but insufficient evidence for changing any practical status to complete.


## M50 stack and queue interaction coverage

M50 adds browser-level interaction checks for the stack and queue practicals. The stack checks exercise array-backed, linked-node and two-stacks-in-one-array representations, including visible model changes after stepping through operations. The queue checks exercise circular FIFO enqueue, deque front insertion, and priority-queue ordering/removal through the interactive controls.

These tests cover representative learner journeys, not every capacity boundary, underflow/overflow path, playback timing, keyboard path, or mobile viewport. The stack and queue practicals remain `in-progress` until their full per-mode acceptance matrices are reviewed and evidenced.
