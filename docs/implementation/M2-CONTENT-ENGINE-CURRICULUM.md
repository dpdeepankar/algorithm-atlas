# M2: Content Engine and Curriculum Architecture

## Objective

Move curriculum structure and lesson source material out of React components into version-controlled content files. Establish a deterministic registry and validate relationships before content is consumed by the web application.

## Implemented

- A framework-independent TypeScript content-engine package.
- Typed contracts for courses, domains, modules, lessons, difficulty, publication status, and validation issues.
- Runtime validation for required fields, hierarchy references, ordering, unique identifiers, scoped slugs, content paths, and prerequisite relationships.
- Directed-cycle detection for lesson prerequisites.
- A deterministic registry with ordered collections and stable ID lookups.
- A DSA curriculum manifest with four domains, six modules, and four published lesson records.
- Four authored MDX source files covering problem modelling, asymptotic analysis, correctness/invariants, and arrays.
- DSA course overview now derives its module and domain data from the validated registry instead of a hardcoded array.
- Automated tests verify manifest validity, broken references, duplicate IDs, cyclic prerequisites, malformed relationship fields, unsafe paths, deterministic lookup, and source-file existence.

## Content contract

The hierarchy is:

`Course → Domain → Module → Lesson`

Each entity has a stable ID independent of its display title or URL slug. Lessons reference their parent entities explicitly. Prerequisites reference lesson IDs, not array positions or route paths.

Lesson metadata is stored in `content/courses/dsa/manifest.json`. Lesson prose is stored separately as MDX under `content/courses/dsa/lessons/`. The metadata `contentPath` is repository-relative to the content root and is restricted to safe `.mdx` paths under `courses/`.

## Validation boundary

The content engine is pure TypeScript and does not depend on Next.js, React, Node filesystem APIs, or a database. This allows the same validation contract to be reused by tests, CI, future authoring tooling, and a publishing pipeline.

The current engine validates metadata and prerequisite graph integrity. The web application imports the manifest at build time and constructs the registry. Published lesson source files are checked for existence and non-empty content in the automated test suite.

## Deliberate non-goals

- MDX compilation and rendering are not part of this increment.
- No arbitrary MDX JSX or imported components are executed.
- No database or learner progress persistence is introduced.
- No authoring CMS or runtime content editing is introduced.
- No content is duplicated into route components.

MDX compilation should be added as a separate, reviewed rendering boundary. Metadata validation must remain independent of the MDX compiler.

## Follow-up

- Add a secure MDX compilation/rendering pipeline with an explicit component allowlist.
- Add lesson routes and curriculum navigation.
- Add concepts as first-class entities and validate concept references.
- Add content versioning and publishing checks.
- Expand the curriculum with deeper lesson coverage only after the content contract is stable.
