# M27 — IGNOU BCA_NEW Foundations and Array Representation

**Status:** Merged to `main` on 2026-12-23.  
**Courses:** MCS-208 Unit 1 and Unit 2; MCSL-209 Data Structures Programming session 1 (proposed sequence).  
**Delivery contract:** Theory and lab shipped together in PR #49.

## Included
- Separate IGNOU course manifest and routes; the existing 64-lesson DSA track remains unchanged.
- Unit 1 lesson: mathematical background, analysis process, runtime and storage complexity.
- Unit 2 lesson: arrays, pointers, C structures, row/column-major formulas, sparse triplets and polynomial representations.
- Interactive labs: exact operation-count and growth calculator for Unit 1; row/column-major address calculator, editable dense matrix, sparse triplet conversion, polynomial coefficient array and C implementation challenges for Unit 2.
- Pure tested primitives for address calculation, sparse conversion and polynomial evaluation/formatting.
- Course-to-lesson-to-lab links and milestone roadmap.

## Syllabus traceability
| MCS-208 topic | Lesson | Lab evidence |
|---|---|---|
| Mathematical background and analysis process | ignou-mcs208-u01-analysis | Operation-count calculator and complexity derivation prompts |
| Runtime complexity | ignou-mcs208-u01-analysis | Exact count models and doubled-input comparison |
| Storage complexity | ignou-mcs208-u01-analysis | Dense vs sparse storage comparison |
| Arrays and pointers | ignou-mcs208-u02-arrays-pointers-structures | Address calculator and C pointer tasks |
| Structures | ignou-mcs208-u02-arrays-pointers-structures | Structure layout and padding explanation/task |
| Sparse matrices | ignou-mcs208-u02-arrays-pointers-structures | Dense-to-triplet interactive conversion |
| Polynomials | ignou-mcs208-u02-arrays-pointers-structures | Coefficient-array representation and evaluation |
| Row-major representation | ignou-mcs208-u02-arrays-pointers-structures | Row-major address calculation |
| Column-major representation | ignou-mcs208-u02-arrays-pointers-structures | Column-major address calculation |

## Verification record (2026-12-23)

- PR #49 merged at `2026-12-23T07:47:52Z`.
- Exact PR head: `bad8fbdf0b5ac751082fbb8d4d9e17ebbe1a7765`.
- Squash merge SHA and resulting `main` head at merge: `7d585a20c59941df549303ac39e280a4e8537e1d`.
- Main push CI run `51279548624` passed: dependency installation, lint, typecheck, unit tests, production build, Playwright setup, Chromium installation and browser end-to-end tests.
- The separate IGNOU curriculum and lab manifests are validated independently from the 64-lesson DSA core. The DSA manifest remains at 64 published lessons and zero drafts.
- MCSL-209 is not declared complete: all 20 practical sessions still require implementation and verification against the current official lab manual.

## Validation requirements
- Validate the IGNOU manifest with the shared content-engine validator.
- Preserve the 64 published DSA lesson IDs and counts.
- Test address formulas, invalid coordinates, rectangular matrix validation, sparse triplets, zero matrices and polynomial evaluation.
- Verify static lesson routes, course navigation and lab routes.
- Run lint, typecheck, unit tests, production build and Playwright.

## Scope boundary
M27 establishes the separate MCS-208/MCSL-209 course track. It does not claim full coverage of the MCSL-209 practical syllabus. Subsequent milestones must pair theory with practical work and must map each practical to the current official lab manual before marking it complete.
