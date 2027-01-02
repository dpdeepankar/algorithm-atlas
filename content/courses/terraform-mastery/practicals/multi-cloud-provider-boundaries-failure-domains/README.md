# Practical: Multi-Cloud Provider Boundaries and Failure-Domain Design

## Objective and safety

Design and statically validate a multi-provider composition using fictional Azure, AWS and Google Cloud identifiers. No live deployment is required. Do not commit credentials, tokens, service-account keys, state or plan artifacts. Label unexecuted authorization and performance tests as not run.

## 1. Justify the topology

Write an ADR identifying the requirement that needs multiple clouds. Compare single-cloud regional recovery, multi-region single-cloud and multi-cloud. Include data gravity, egress, identity, policy, network, support and staffing costs. **Evidence:** ADR, assumptions, rejected options and measurable acceptance criteria.

## 2. Provider requirements and aliases

Create a disposable root with explicit provider sources and constrained versions. Add a second AWS alias for a separate account or region using placeholders. Explain requirements versus configurations versus aliases. **Evidence:** HCL, lock-file review checklist and provider-to-target map.

## 3. Child-module contract

Declare required provider aliases with `configuration_aliases`; map root configurations explicitly in the module block. Ensure the child contains no credentials or implicit target selection. **Evidence:** root/child snippets, static validation output and mapping diagram.

## 4. Federation threat model

Design separate GitHub OIDC trust for Azure, AWS and Google Cloud in dev/prod. Record issuer, audience, subject constraints, principal and role scope. Include forked PRs, untrusted branches and workflow-file changes. **Evidence:** trust matrix and negative test definitions. Do not create live credentials.

## 5. State ownership

Choose one multi-provider root or independent roots. Define state owner, backend, identity, recovery objective and consumer contract. **Evidence:** state-boundary diagram and ownership table.

## 6. Partial-apply tabletop

Model Azure creation succeeding before an AWS API failure. Define state reconciliation, retry safety, operator checks and compensation decision. Repeat for GCP permission denial and provider throttling. **Evidence:** incident timeline, detection signals and recovery runbook.

## 7. Portability review

Design a shared workload interface while retaining provider-specific network and identity modules. Identify truly common fields and reject abstractions that hide security controls. **Evidence:** interface, implementation mapping and compatibility test plan.

## 8. Adversarial review

Assume a central GitHub workflow is compromised. Enumerate paths to each cloud identity, state backend, plan, secret and production API. Define prevention, detection and proof. **Evidence:** threat model, prioritized findings and residual-risk register.

## Benchmark protocol

Pin Terraform/provider versions, runner, module revisions, resource count, state size, cache and concurrency. Repeat trials under comparable API conditions. Report median/p95 for queue, init, plan and apply separately, plus requests, retries, throttling and failures. No benchmark results are supplied.

## Completion criteria

ADR, provider map, identity matrix, module contract, state diagram, partial-apply runbook and adversarial review must agree. A diagram is not proof of federation or authorization. Live tests remain pending unless executed in an authorized disposable environment.
