# DBMS Unit 5 Implementation Record

**Milestone:** Integrity, functional dependencies and normalization  
**Branch:** feat/dbms-unit-05-integrity-normalization  
**Base main SHA:** e95c30eda5c2f10423116c1eba516f9006313f53

## Planned sequence and lesson drafts

1. Integrity constraints and key design — drafted.
2. Insertion, deletion and update anomalies — drafted.
3. Functional dependencies, attribute closure and candidate keys — drafted.
4. First and Second Normal Forms: atomicity and partial dependencies — drafted.
5. Third Normal Form and BCNF: transitive dependencies and determinant rules — drafted.
6. Lossless-join and dependency-preserving decomposition — drafted.

All six lessons are committed but intentionally unpublished. Each includes worked examples, assumptions/limitations, common mistakes, exam answer guidance and independent practice with answers. The unit bank now contains eight complete original curriculum-practice questions with worked steps and remediation; no unsupported PYQ provenance is claimed.

## Technical acceptance focus

- Attribute closure and candidate-key derivations must be independently checked.
- Normal-form tests must use formal definitions and distinguish prime from non-prime attributes.
- 3NF and BCNF examples must enumerate candidate keys and determinants rather than rely on intuition.
- Binary lossless-join criterion must be applied only with its stated assumptions; multiway decompositions need a valid sequence or chase.
- Lossless join and dependency preservation must be checked separately.
- Every example must state functional dependencies and relation schemas explicitly.
- No unsupported PYQ provenance; original practice remains labelled curriculum practice.
- Learner-facing content must remain institution-neutral.

## Implementation completed on branch

- Added six lesson records (sequences 21–26) with a linear prerequisite chain after Unit 4.
- Added eight Unit 5 questions covering closure, candidate keys, 1NF/2NF, 3NF/BCNF, lossless join, dependency preservation and design trade-offs.
- Extended DBMS regression tests for lesson inventory, route/prerequisite integrity, lesson structure and question provenance/completeness.
- Updated the course overview inventory to 26 lessons and 40 worked questions for the post-merge state.

## Publication gate

Do not register lessons in the learner-facing manifest until the eight-question unit bank, route/prerequisite metadata, completeness tests, content/prohibited-term checks and all applicable repository gates are ready. Do not open a PR or claim CI validation before those checks run on the exact PR head.

## Frozen scope

No DSA or Statistical Techniques changes. No DBMS practicals before corresponding theory is complete. No later-unit placeholders.
