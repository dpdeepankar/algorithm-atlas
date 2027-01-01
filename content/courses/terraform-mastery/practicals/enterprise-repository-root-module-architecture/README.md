# Practical: Enterprise Repository and Root-Module Architecture

## Objective

Design a repository and deployment boundary model for an Azure platform with dev, UAT and production. Use diagrams, local fixtures and policy/permission tables. No cloud deployment is required.

## Safety and assumptions

- Do not use production credentials or state.
- Treat repository folders as source organization only, not security controls.
- Distinguish backend permissions from provider permissions.
- Do not claim Azure isolation until demonstrated by an authorization test or documented platform control.
- Use fictional subscription IDs and resource names.

## Exercise 1: map the four boundaries

Draw source, deployment, state and authorization boundaries for a shared network platform and three application environments. Mark the teams that own each boundary. Identify where boundaries align and where they intentionally differ.

Deliverable: one diagram and a table listing each root, backend key, owner and execution identity.

## Exercise 2: choose monorepo, multirepo or hybrid

Evaluate three options for a network module used by 20 application roots. Score each against atomic refactoring, release cadence, permissions, auditability, CI impact analysis, discoverability and consumer compatibility. Record assumptions and rejected alternatives in an ADR. Repository count is not a security metric.

## Exercise 3: design root-module composition

Create a proposed tree with separate root modules for shared networking and environment workloads. Identify child modules and their inputs/outputs. Explain why backend configuration and environment identity belong at the root/execution boundary rather than hidden in a generic child module.

## Exercise 4: design least-privilege access

Create a matrix for state read/lock, state write, resource read, resource create/update/delete, plan-artifact read and production approval. Define separate dev, UAT and prod workload identities. Add negative tests: a dev identity must be denied access to production state and resources. A successful dev deployment is not evidence of denied production access.

## Exercise 5: model CI impact

Define path-to-validation rules. A shared module change must trigger consumer roots; a production workflow change must trigger workflow/security validation; a documentation-only change may avoid infrastructure planning. Include a safe fallback when impact analysis is uncertain. Bind saved plans to exact commit and immutable inputs.

## Exercise 6: root contract review

Draft typed inputs for environment, subscription ID, location, naming prefix and network ranges. Define validation and outputs. Identify values that must never be outputs, such as credentials or secret material. Explain how a root verifies the intended Azure subscription before destructive operations.

## Exercise 7: adversarial isolation review

Given three environment directories, one shared service principal with broad subscription permissions and a common state container, enumerate attack and failure paths. Redesign identity and backend access. Specify evidence proving the dev pipeline cannot read or mutate production state.

## Evidence package

- Boundary diagram.
- Monorepo/multirepo decision matrix and ADR.
- Root/module tree.
- Backend and identity permission matrix.
- CI impact map.
- Root input/output contract.
- Adversarial findings and negative-test plan.

## Performance protocol

If comparing CI layouts, pin Terraform and provider versions, runner class, cache strategy, root set and fixture state. Run repeated trials and report median/p95 duration, init time, plan time, provider request count, cache hit rate and failures. Separate queue time from execution time. This lab supplies no benchmark results.

## Completion standard

A repository tree alone is not a completed architecture. Show how ownership, state, backend access, provider permissions, approvals and CI impact analysis work together, including failure and unauthorized-access scenarios.
