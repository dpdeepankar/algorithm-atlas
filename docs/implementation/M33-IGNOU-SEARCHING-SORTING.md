# M33 — IGNOU MCS-208 Unit 9: Searching and Sorting

**Delivery:** Four IGNOU-specific theory lessons; existing search and internal-sort labs reused; new heap-sort, stable multi-key sort and external merge-sort practicals.
**Official syllabus source:** IGNOU BCA_NEW Programme Guide, Version 2.0 (July 2026), Section 4.4, MCS-208 Unit 9.
**Practical traceability:** Proposed learning-sequence sessions 12–15 and 20 map to the Algorithms track. They are not represented as official manual session numbers.

## Official Unit 9 outcomes

The programme guide lists:
- Linear search and binary search, including applications.
- Internal sorting: insertion, bubble, quick, two-way merge and heap sort.
- Sorting on several keys.
- External sorting algorithms.

The guide confirms MCSL-209 has 10 Algorithms sessions in Section 2. The current official Section-2 session-wise manual was not located in eGyanKosh during this audit. The repository's session indexes 12–15 and 20 remain proposed learning-sequence numbers, not official manual numbering.

Source:
- [IGNOU BCA_NEW Programme Guide, Version 2.0 (July 2026)](https://egyankosh.ac.in/bitstream/123456789/124490/1/Programme%20Guide%20%281%29.pdf)

## Theory delivered

| Outcome | IGNOU lesson | Reused DSA theory |
|---|---|---|
| Linear/binary search and applications | Searching Algorithms | dsa-lesson-f08 |
| Internal sorting and algorithm selection | Internal Sorting Algorithms | dsa-lesson-f09, f10, f11, f12, tr09, tr10 |
| Multi-key ordering and stability | Sorting on Several Keys | Stable comparator and merge-sort theory from f09/f12 |
| External sorting and I/O model | External Sorting Algorithms | Existing internal merge-sort foundations; new external-memory model |

The lessons align MCS-208 outcomes to the existing DSA core. They do not duplicate the 64-lesson DSA curriculum or the independent 20-pattern index.

## Practical coverage

Reused:
- Linear search: /labs/linear-search
- Binary search: /labs/binary-search
- Bubble sort: /labs/bubble-sort
- Selection sort (optional extension): /labs/selection-sort
- Insertion sort: /labs/insertion-sort
- Quicksort: /labs/quick-sort
- Two-way merge sort: /labs/merge-sort
- Binary heap operations: /labs/binary-heap

New:
- /labs/heap-sort: dedicated in-place max-heap sorting trace; heap operations are not misrepresented as heap sort.
- /labs/multi-key-sorting: stable lexicographic merge sort over records, with configurable key-priority profiles and visible comparisons/writes.
- /labs/external-sorting: bounded-memory external merge-sort simulation with run generation, configurable memory capacity and fan-in, run pointers, merge passes and final output.

## Algorithm boundaries and complexity

- Linear search is \(O(n)\); binary search is \(O(\log n)\) only with sorted random-access data and a consistent comparator.
- Bubble/insertion are \(O(n^2)\) worst case; insertion is adaptive and stable.
- Quicksort is expected \(O(n\log n)\) but \(O(n^2)\) worst case.
- Two-way merge sort is \(O(n\log n)\), stable, and uses \(O(n)\) auxiliary space.
- Heap sort is \(O(n\log n)\) in all cases and \(O(1)\) auxiliary space; it is not stable.
- Stable multi-key sorting compares ordered keys lexicographically and preserves input order when all selected keys tie.
- External merge sort generates runs bounded by memory capacity \(M\), then merges at most fan-in \(F\) runs per pass. The lab simulates I/O boundaries; it does not claim to read or write actual disk files.

## Proposed practical sequence

- 12: Linear and binary search.
- 13: Bubble, selection and insertion sort.
- 14: Quicksort and two-way merge sort.
- 15: Heap sort and priority queues.
- 20: Multi-key sorting, external sorting and integrated algorithm selection.

The session indexes are proposed only. The exact official MCSL-209 Section-2 session descriptions remain to be reconciled before claiming complete practical-manual coverage.

## Validation

- Heap-sort tests cover empty/small inputs, permutations, duplicates and negative values through the existing sorting trace suite.
- Multi-key tests cover lexicographic ordering, stable ties, input immutability and invalid key definitions.
- External-sort tests cover bounded run generation, multi-pass merge, one-run input, memory/fan-in validation and non-finite values.
- Curriculum tests cover Unit 9 routes, canonical reused DSA lesson IDs and proposed practical mapping.
- Playwright tests cover lesson/lab links, heap-sort completion, stable multi-key output and external sorting with non-default memory/fan-in settings.
- Full CI must pass lint, typecheck, unit tests, production build and Playwright on the exact PR head and again on main after merge.

## Boundaries

M33 does not claim to implement replacement selection, polyphase merge, real filesystem I/O, database index structures or distributed sorting. The external lab is a deterministic I/O-model simulation. Selection sort is exposed as an optional extension because it already exists in the DSA lab catalogue; it is not added to the official Unit 9 required-algorithm list.
