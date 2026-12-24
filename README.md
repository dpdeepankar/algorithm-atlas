# Algorithm Atlas

Algorithm Atlas is an interactive engineering learning platform built around a deliberate learning loop:

**Learn → Visualize → Implement → Analyse → Apply**

The first track is Data Structures and Algorithms (DSA). The platform is designed to teach learners how to derive, implement, analyse, debug, and defend algorithms rather than merely memorize solutions.

## Product principles

- Conceptual depth before shortcuts.
- Visual explanations connected to executable implementations.
- Complexity analysis with explicit assumptions.
- Practice that measures independent problem-solving, not just activity.
- Accessible, responsive, and keyboard-friendly experiences.
- A modular monolith until real operational needs justify separation.

## Repository layout

```text
apps/
  web/                 # Next.js application
packages/
  ui/                  # Shared UI components (future extraction)
  shared-types/        # Shared TypeScript contracts (future extraction)
  validation/          # Shared runtime schemas (future extraction)
content/
  courses/
  concepts/
  algorithms/
  data-structures/
  problems/
  papers/
  roadmaps/
docs/
  product/
  architecture/
  implementation/
  security/
  testing/
  adr/
database/
  schema/
  migrations/
scripts/
.github/
  workflows/
```

## Getting started

Prerequisites:
- Node.js 22 or newer
- pnpm 10 or newer

Install dependencies and start the application:

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

Useful commands:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Engineering workflow

- Work on short-lived feature branches.
- Keep `main` releasable.
- Validate inputs at system boundaries.
- Keep business logic out of UI components.
- Keep database access server-side.
- Do not execute untrusted learner code in the main app process.
- Add tests for behavior and failure paths.
- Record material architectural decisions in `docs/adr/`.

## Project status

M0 foundation is in progress. The initial Next.js shell, homepage, DSA overview, workspace configuration, and CI workflow are being established. Product requirements and architecture constraints are documented under `docs/`.
