# M27 — IGNOU BCA_NEW Foundations and Array Representation

**Status:** Implementation in progress on a feature branch.  
**Courses:** MCS-208 Unit 1 and Unit 2; MCSL-209 Data Structures Programming session 1 (proposed sequence).  
**Delivery contract:** Theory and lab ship together in this PR.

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

## Validation requirements
- Validate the IGNOU manifest with the shared content-engine validator.
- Preserve the 64 published DSA lesson IDs and counts.
- Test address formulas, invalid coordinates, rectangular matrix validation, sparse triplets, zero matrices and polynomial evaluation.
- Verify static lesson routes, course navigation and lab route.
- Run lint, typecheck, unit tests, production build and Playwright.
- Do not mark MCSL-209 as fully covered until all 20 sessions are implemented and checked against the current official lab manual.
