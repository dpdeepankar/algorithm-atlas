# Unit 8 Implementation Record: Complex Queries

**Status:** Complete implementation candidate; exact-head CI and review pending.  
**Branch:** feat/dbms-unit-08-complex-queries  
**Base:** main at e40efe447c500db0394438829a68052e502a2eba

## Scope delivered

Four sequential lessons are provided:

1. Join fundamentals: equi, theta and natural joins, relational-algebra semantics, duplicate multiplicity, NULL behaviour and physical join algorithms.
2. Self joins and outer joins: hierarchy traversal, LEFT/RIGHT/FULL preservation, anti-joins, ON-versus-WHERE semantics and COUNT(*) versus COUNT(non-null key).
3. Nested and correlated subqueries: scalar results, IN/NOT IN, EXISTS/NOT EXISTS, correlated aggregates, ANY/ALL, derived tables and optimizer transformations.
4. Views and database objects: view updatability, materialized views, index design and write costs, composite-index prefixes, sequences and synonyms with dialect caveats.

Each lesson includes motivation, prerequisites, worked reasoning, SQL examples, limitations, common mistakes, exam-answer structure and recap. SQL product-specific behaviour is identified rather than presented as universally portable.

## Practice and provenance

Eight Unit 8 questions are included with complete answer summaries, at least five solution steps and remediation. All eight are explicitly curriculum-practice with empty source references. No PYQ origin or paper session is claimed.

## Publication and integration

- Module: dbms-module-08.
- Lesson IDs: dbms-lesson-u08-joins, dbms-lesson-u08-self-outer, dbms-lesson-u08-subqueries, dbms-lesson-u08-objects.
- Lesson sequences: 36–39, each with a stable route slug and sequential prerequisite.
- Question bank: Unit 8, eight questions.
- Unit 7 publication correction: PR #150 had merged, but its five lesson records remained draft, so the published-module filter still hid Unit 7 from learners. This milestone changes those five statuses to published and updates the Unit 7 regression test. This is a concrete DBMS navigation/question-bank integration correction, not a content rewrite.
- Unit 8 lessons are marked published in the PR branch; they become visible only when the PR merges to main.
- Expected published inventory after merge: Units 1–8; 39 lessons; 64 worked questions.

## Validation contract

The Unit 7 and Unit 8 Vitest suites assert lesson counts, stable IDs, sequential routes/prerequisites, published registry counts, topic coverage, eight complete questions and institution-neutral learner-facing text. The required exact-head pipeline remains lint, typecheck, unit tests, production build and Playwright E2E. Manual review must also check SQL semantics, accessibility, responsive behaviour, route integrity, provenance and absence of unrelated file changes.

## Frozen boundaries

No DSA, Statistical Techniques, C++ practical or unrelated product files are in scope. Unit 8 questions are original practice, not past-paper reproductions.


## Current-code past-paper practice addendum

A subsequent, separate practice batch added two independently authored and paraphrased Unit 8 exercises while preserving the eight original curriculum-practice items:

- December 2024 Q3(c), 6 source marks: self joins and outer joins.
- June 2025 Q5(f), 5 source marks: nested queries.

Each exercise records exact source metadata and an official paper URL. The printed marks are provenance, not a claim that the new exercise has identical marking. Unit 8 contains 10 questions: eight original and two current-code-derived. June 2026 Q3(a) is mapped to Unit 9 by the question-level index and is moved there in the Unit 9 provenance-correction milestone. The initial eight-question implementation record above remains historically accurate for the original curriculum-practice set.


## Unit 9 sourced practice and provenance correction

The June 2026 question-level index maps Q3(a) to Unit 9 because it covers advanced views, updateability and GROUP BY restrictions. The independently authored exercise is therefore stored in Unit 9, not Unit 8. Unit 9 also contains a separate paraphrased exercise from June 2026 Q3(b)(i), covering stored procedures versus triggers. Both retain exact source metadata, official PDF URL and worked solutions. Unit 9 has eight original and two sourced questions (10 total). The overall question bank is 142: 128 original plus 14 sourced.
