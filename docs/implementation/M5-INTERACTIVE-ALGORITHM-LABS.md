# M5: Interactive Algorithm Labs

## Objective

Introduce a deterministic algorithm execution engine and a reusable browser visualizer. Algorithm implementations must not depend on React or browser APIs.

## Engine contract

The `@algorithm-atlas/algorithm-engine` package produces an `AlgorithmTrace` containing the input snapshot, ordered events, final result, and operation counters. Every event contains a full state snapshot, affected indices, a human-readable explanation, and cumulative comparison/write counts.

Supported algorithms:

- Bubble sort, Selection sort, Insertion sort
- Linear search, Binary search

Binary search validates its sorted-input precondition. Inputs are finite numeric arrays with 1–40 values. Trace generation does not mutate the caller's array. Given the same algorithm and input, the generated trace is deterministic.

## Playback model

The browser component renders the selected event snapshot by index. Previous/next navigation therefore replays stored states instead of rerunning the algorithm. Play, pause, reset, replay, speed selection, and input randomization are supported.

## Known limitations

- The first lab set is intentionally limited to array sorting and searching.
- Events store full array snapshots. This is easy to inspect and replay, but memory use grows with event count and array size. It is appropriate for the current 40-element cap; a future large-input engine should consider deltas/checkpoints.
- Input generation uses a versioned seed and explicit size/value bounds. The same seed and configuration reproduce the same array, and the configuration is encoded in the experiment URL. Trace generation is deterministic for a given algorithm and input.
- The current visualizer is numeric-array-specific. Trees, graphs, heaps, and DP will need richer state projections rather than forcing every structure into this renderer.
- Complexity labels are explanatory metadata, not empirical benchmark measurements.
- This milestone does not execute learner-submitted code. No untrusted code runs in the web process.

## Teaching alignment

- F08 Searching Algorithms links to the Linear Search and Binary Search labs.
- F09 Sorting Fundamentals links to the Bubble, Selection, and Insertion Sort labs.
- F10 Elementary Sorting Algorithms uses the same three sorting labs for detailed trace exercises.
- The lesson establishes the algorithm's contract, invariants, and complexity. The lab exposes concrete execution events and counters; it is not a substitute for the proof or analysis.

## Verification

CI is responsible for lint, typecheck, unit tests, production build, and Playwright browser tests. Do not treat a created workflow run as a passing check until its conclusion is successful.
