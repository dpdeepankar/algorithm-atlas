# DBMS Unit 5 Implementation Record

**Milestone:** Integrity, functional dependencies and normalization  
**Branch:** feat/dbms-unit-05-integrity-normalization  
**Base main SHA:** e95c30eda5c2f10423116c1eba516f9006313f53

## Planned sequence

1. Integrity constraints and key design.
2. Insertion, deletion and update anomalies.
3. Functional dependencies, attribute closure and candidate keys.
4. First and Second Normal Forms: atomicity and partial dependencies.
5. Third Normal Form and BCNF: transitive dependencies and determinant rules.
6. Lossless-join and dependency-preserving decomposition.

## Current implementation slice

Five substantive lesson drafts are committed but intentionally unpublished:
- Integrity constraints, key design, referential actions and SQL DDL.
- Insertion, update and deletion anomalies, with functional dependencies explaining the redundancy.
- Functional dependencies, iterative attribute-closure calculation, superkeys, candidate keys and prime attributes.
- 1NF atomicity, 2NF's full-functional-dependency rule, partial dependencies and a worked decomposition.
- Formal 3NF and BCNF tests, candidate-key/prime-attribute reasoning, a 3NF-but-not-BCNF example, and decomposition trade-offs.

Each lesson includes worked examples, assumptions/limitations, common mistakes, exam answer guidance and independent practice with answers. Unit 5 remains unpublished until all six lessons and at least eight complete unit questions are ready.

## Technical acceptance focus

- Attribute closure and candidate-key derivations must be independently checked.
- Normal-form tests must use formal definitions and distinguish prime from non-prime attributes.
- 3NF and BCNF examples must enumerate candidate keys and determinants rather than rely on intuition.
- Decompositions must be checked for lossless join and dependency preservation separately.
- Every example must state functional dependencies and relation schemas explicitly.
- No unsupported PYQ provenance; original practice remains labelled curriculum practice.
- Learner-facing content must remain institution-neutral.

## Frozen scope

No DSA or Statistical Techniques changes. No DBMS practicals before corresponding theory is complete. No later-unit placeholders.
