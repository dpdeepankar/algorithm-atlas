# M2: Content Engine and Curriculum Architecture

## Objective

Move curriculum structure and lesson source material out of React components into version-controlled content files. Establish a deterministic registry and validate relationships before content is consumed by the web application.

## Implemented

- Framework-independent TypeScript content-engine package.
- Typed contracts for courses, domains, modules, and lessons.
- Runtime validation for required fields, hierarchy references, ordering, unique identifiers, scoped slugs, safe content paths, and prerequisite relationships.
- Directed-cycle detection for lesson prerequisites.
- Deterministic registry with ordered collections and stable ID lookups.
- DSA curriculum manifest with four domains, six modules, and four published lesson records.
- Four authored MDX source files covering problem modelling, asymptotic analysis, correctness/invariants, and arrays.
- DSA course overview derives module and domain data from the registry rather than a hardcoded array.
- Automated tests cover malformed metadata, broken references, duplicate IDs, cyclic prerequisites, deterministic lookup, and source-file existence.

## Content contract

The hierarchy is:

`Course → Domain → Module → Lesson`

Each entity has a stable ID independent of its display title or URL slug. Lessons reference parent entities explicitly. Prerequisites reference lesson IDs, not array positions or route paths.

Lesson metadata is stored in `content/courses/dsa/manifest.json`. Lesson prose is stored separately as MDX under `content/courses/dsa/lessons/`. The metadata `contentPath` is repository-relative to the content root and restricted to safe `.mdx` paths under `courses/`.

## Validation boundary

The content engine is pure TypeScript and has no dependency on Next.js, React, filesystem APIs, or a database. The same contract can be reused by tests, CI, authoring tools, and a future publishing pipeline.

The web application imports the manifest at build time and constructs the registry. Published lesson source files are checked for existence and non-empty content by automated tests.

## Deliberate non-goals

- MDX compilation and rendering are not included in this increment.
- Arbitrary MDX JSX or imported components are not executed.
- No database or learner progress persistence is introduced.
- No authoring CMS or runtime content editing is introduced.
- Content is not duplicated into route components.

MDX compilation should be introduced as a separate, reviewed rendering boundary. Metadata validation must remain independent of the MDX compiler.

## Follow-up

- Add a secure MDX compilation/rendering pipeline with an explicit component allowlist.
- Add lesson routes and curriculum navigation.
- Add concepts as first-class entities and validate concept references.
- Add content versioning and publishing checks.
- Expand curriculum depth after the content contract is stable.
