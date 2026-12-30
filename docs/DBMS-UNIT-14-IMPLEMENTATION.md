# DBMS Unit 14 Implementation Record

## Scope and coverage

Unit 14 covers data warehousing and data mining through five published lessons (sequences 63–67):

1. Warehouse purpose, four characteristics, OLTP/OLAP and analytical-store boundaries.
2. Warehouse architecture, source systems, staging, metadata, ETL/ELT, data quality, watermarks and idempotent incremental loads.
3. Dimensional modelling, fact grain, dimensions, additive measures, star/snowflake/fact constellation schemas and OLAP operations.
4. Data-mining workflow and supervised classification using KNN and decision trees, including distance and information-gain calculations.
5. Clustering, K-means, association-rule mining, support/confidence/lift and responsible applications.

The scope follows the official Unit 14 study material at https://egyankosh.ac.in/handle/123456789/121547 and the structured-data coverage stated there. Learner-facing content remains institution-neutral.

## Practice and provenance

Eight original curriculum-practice questions remain distinct. Five paraphrased, independently solved current-code MCS-207-derived exercises are added from December 2024 Q5(b)/Q5(d), June 2025 Q5(c)/Q5(d), and June 2026 Q5(d). Each records source ID, paper code, session, exact question part, source marks, programme context and official PDF URL. The source programme headers identify PGDCA-NEW or PGDCA-NEW / MSCDSA; they are not represented as BCA_NEW examination sittings. Source marks are provenance only. Unit 14 now has 13 questions: eight original and five sourced.

## Validation

Dedicated Vitest coverage checks the five lesson records, prerequisite chain, published inventory, required concepts, worked examples, question structure and learner-facing neutrality. Existing course-wide inventory assertions are updated to 14 modules and 67 published lessons. Exact-head CI must pass lint, typecheck, unit tests, production build and Playwright E2E before merge.

## Boundaries

Only DBMS Unit 14 is in scope. DSA, Statistical Techniques, C++ practical work and unrelated product changes remain frozen.
