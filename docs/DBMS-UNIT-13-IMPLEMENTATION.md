# Unit 13 Implementation Record: Object-Oriented Database

**Status:** Release candidate; four lessons and eight original practice questions implemented, pending exact-head validation and merge.  
**Branch:** feat/dbms-unit-13-object-oriented-databases  
**Base main SHA:** 4f40e9a24a0ef152e89008e3d449e0452860e5b9

## Coverage mapped to the course unit

1. Why object-oriented databases: limitations of relational mapping for complex objects.
2. Object-relational database systems: complex data types, SQL type inheritance, additional object-oriented data types, object identity and reference types.
3. Object-oriented database systems: object model, ODL, OML and OQL.
4. OODBMS versus object-relational database systems.

## Lesson sequence

1. `u13-why-object-oriented-databases-and-complex-objects.mdx`
2. `u13-object-relational-systems-complex-types-inheritance-references.mdx`
3. `u13-object-model-identity-odl-oml-and-oql.mdx`
4. `u13-compare-oodbms-and-object-relational-databases.mdx`

## Source and terminology review

The official Unit 13 study material was consulted for its scope and terminology: https://egyankosh.ac.in/bitstream/123456789/121546/3/Unit-13.pdf. It explicitly covers relational limitations, object-relational complex types, SQL inheritance, object identity and reference types, object model, ODL, OML, OQL, and OODBMS-versus-object-relational comparison.

ODMG concepts are presented as a model/standard vocabulary, not as universally implemented vendor syntax. SQL object-relational examples are labelled conceptual or vendor-dependent. OQL snippets are illustrative and not claimed to run on a particular commercial engine.

## Practice contract

Eight original curriculum-practice questions cover object persistence, identity versus value equality, complex types, inheritance, ODL, OQL, references/dangling objects and model selection. All use `origin: "curriculum-practice"` and `sourceRefs: []`; no unsupported PYQ provenance is claimed.

## Validation

- Four lessons registered at sequences 59–62 with sequential prerequisites.
- Eight complete questions with worked summaries, at least five solution steps and remediation.
- Dedicated tests for module/lesson inventory, topic coverage, question completeness and institution-neutrality.
- Exact PR-head gates required: lint, typecheck, unit tests, production build and Playwright E2E.
