# M41 Practical Coverage Audit

**Baseline:** M40 merge `30745fb6121c697f7e82cb773c2548919288c1d0`  
**Scope:** the 19 practicals registered by `content/courses/dsa/lab-manifest.json`, their canonical theory references, the lab catalog and the dynamic lab route.  
**Status:** registry and route-closure audit implemented; detailed interaction, accessibility and algorithm-semantic review remains in progress.

## Registry and route findings

- The canonical DSA lab manifest registers 19 practicals.
- Each registered `labPath` resolves to an identifier in `apps/web/lib/lab-catalog.ts`.
- The dynamic route `apps/web/app/labs/[algorithm]/page.tsx` generates static parameters from the lab catalog and dispatches specialised components where available, with the generic array algorithm visualizer as the fallback for supported sorting/searching algorithms.
- All 19 registered practicals have at least one canonical published theory lesson reference.
- The independent lab catalog contains additional algorithm visualizers beyond the 19 manifest practicals. Those are routeable catalog entries, not silently counted as registered practicals.
- Seven historical lab IDs resolve through compatibility aliases. They are not duplicate learner-facing catalog entries.
- All 19 manifest entries currently use `status: in-progress`. This audit does not relabel them as complete merely because a route exists.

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

## Functional and teaching-quality observations

The first component pass confirms that registered routes use interactive state models or deterministic algorithm traces. Several components expose manual step/back/replay controls, while some additionally support timed playback. The visualisers are teaching tools, not execution sandboxes: C implementation tasks shown in some practicals are learner exercises and are not executed by the application.

The following remain explicit review items rather than assumed successes:

1. Exercise every operation mode against empty, singleton, duplicate, boundary, overflow/underflow, missing-key and malformed-input cases.
2. Verify each displayed metric against the trace engine's definition; distinguish cumulative counters from per-event counters.
3. Verify playback reset, input changes during playback, deterministic replay and state snapshots.
4. Review small-screen overflow and keyboard/screen-reader interaction for every specialised component.
5. Verify that each lab teaches the registered lesson outcomes rather than merely sharing a topic label.
6. Inspect the unregistered catalog entries and decide whether they are intentionally supplemental or should be registered as practicals. Do not inflate the 19-practical count.

## Curriculum gap candidates

- The registered practical catalogue has no dedicated dynamic-programming state/transition/table laboratory. The lesson-depth audit already identified DP theory expansion as a prerequisite. Any DP lab must be delivered in the same change set as the required theory expansion, after state derivation and recurrence reasoning are complete.
- The current registry-to-route test proves existence and theory-reference closure, not that the practical is pedagogically complete or technically correct.
- A route can be present while its manifest status remains `in-progress`. Status semantics need a deliberate definition and evidence-based completion criteria before changing values.

## M41 acceptance criteria

- All 19 registered routes resolve and remain statically discoverable.
- Every registered practical references published canonical theory.
- Every interactive mode has tests for normal, boundary and invalid states.
- Trace snapshots and playback controls remain deterministic and reversible where promised.
- Accessibility and responsive behaviour are checked on every registered route.
- Practical outcomes map to theory outcomes; any missing theory is completed first or in the same paired milestone.
- No lesson IDs, practical IDs, routes, progress keys or compatibility aliases are broken.
- No status is marked complete without passing its explicit acceptance criteria.
