# Architecture Baseline

## Initial architecture
Use a modular monolith for the first releases.

- Web application: Next.js App Router with TypeScript strict mode.
- UI: Tailwind CSS and accessible component primitives.
- Educational content: version-controlled MDX with validated metadata.
- Structured application state: PostgreSQL.
- ORM: Drizzle, subject to an implementation spike and ADR.
- Runtime validation: Zod.
- Math rendering: KaTeX.
- Initial search: PostgreSQL full-text search, aliases, and ranking.
- Testing: Vitest, React Testing Library, Playwright, and accessibility checks.
- CI: GitHub Actions.

Exact dependency versions must be pinned by the package manager when the application scaffold is generated. Do not invent or casually float versions.

## Logical modules
- Curriculum and content
- Learning progress
- Identity and access
- Search and discovery
- Labs and visualization
- Assessment and practice

These are code boundaries inside one deployable application initially, not separate services.

## Content architecture
- MDX contains authored educational prose and lesson structure.
- YAML or typed metadata contains stable IDs, hierarchy, ordering, tags, prerequisites, and relationships.
- PostgreSQL contains learner-specific state and structured records requiring transactional updates.
- Static assets live in object storage or the application asset pipeline.

## Visualization architecture
Algorithm implementations emit deterministic execution events such as compare, swap, write, visit, enqueue, dequeue, and complete. Visualizers consume those events through a shared state reducer. Expensive visualization work should run in a Web Worker where appropriate.

## Untrusted code execution
Do not run arbitrary learner code inside the Next.js server. If introduced, use a separately isolated service with strict CPU, memory, time, filesystem, process, and network controls. Evaluate the isolation boundary rather than assuming a container alone is sufficient.

## Evolution rule
Introduce infrastructure only when a measured requirement justifies it. Kubernetes, message brokers, caches, and microservices are not baseline dependencies.