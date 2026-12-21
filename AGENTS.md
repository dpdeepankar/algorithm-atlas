# Agent Instructions

## Mission
Build Algorithm Atlas as a high-quality interactive engineering learning platform. The initial learning track is Data Structures and Algorithms (DSA). The learning loop is: Learn → Visualize → Implement → Analyse → Apply.

## Before changing code
1. Read this file and relevant product/architecture documents.
2. Inspect the existing implementation; do not assume a clean workspace.
3. Identify the smallest coherent change and dependencies.
4. State important assumptions and risks in the work plan.
5. Preserve existing conventions unless documented otherwise.

## Architecture
- Use a modular monolith by default.
- Keep domain logic independent of React components and route handlers.
- Keep database access server-side.
- Validate external input at boundaries.
- Prefer explicit typed contracts.
- Avoid premature microservices, Kubernetes, Kafka, Redis, and abstractions without demonstrated requirements.
- Never execute arbitrary learner code in the main web application process.
- Keep educational content separate from presentation components.

## TypeScript and quality
- TypeScript strict mode is required.
- Avoid `any`; isolate and explain any unavoidable use.
- Prefer small cohesive modules and clear names.
- Handle loading, empty, error, and success states.
- Do not silently swallow errors or add unnecessary dependencies.

## Security
- Never commit secrets, credentials, tokens, or real environment files.
- Treat MDX and user-generated content as untrusted.
- Do not use unsafe HTML rendering without a reviewed sanitization strategy.
- Enforce authorization server-side.
- Do not log secrets, session tokens, or sensitive learner data.
- Future code execution requires separate isolation with strict CPU, memory, time, filesystem, process, and network controls.

## Testing
- Add unit tests for domain behavior.
- Add integration tests for persistence and API boundaries.
- Add end-to-end tests for critical learner journeys.
- Test invalid input and failure behavior.
- Run lint, typecheck, tests, and production build when supported.
- Never claim a check passed unless it was actually executed.

## Content quality
Every substantial lesson should explain why the concept exists, its mental model, a worked example, correctness reasoning, complexity assumptions, edge cases, trade-offs, and exercises requiring independent reasoning.

## Delivery report
Report what changed, files created or modified, checks actually run, known gaps/risks, and follow-up work.