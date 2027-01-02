# Practical: Terraform CI/CD, Plan Approval and Environment Promotion

## Objective and safety

Design and validate a Terraform delivery pipeline that separates untrusted pull-request validation from protected environment deployment. The lab uses a local Terraform root and workflow design exercises. It does not require cloud credentials or deploy real infrastructure.

Never commit state files, saved plans, credentials, OIDC tokens or unredacted provider logs.

## Exercise 1: Draw the trust graph

Create a trust graph from source commit to cloud API. Include the GitHub workflow, runner, OIDC issuer, federated credential, backend identity, provider identity, state backend, plan artifact, environment reviewer and target subscription.

For each edge, identify the credential or artifact, its issuer, audience, lifetime, access scope and verification point.

## Exercise 2: Separate speculative and authoritative plans

Design two paths:
- Pull-request validation: formatting, init without backend where appropriate, validate, lint, tests, policy and optionally a speculative plan.
- Protected deployment: environment-specific init, authoritative plan, review, saved-plan integrity check and apply.

Explain why a pull-request plan cannot be treated as an approved production plan.

## Exercise 3: Bind approval to an exact plan

Define a metadata record containing source SHA, Terraform version, lock-file digest, backend/environment identity, plan digest, run ID, creation time and expiry. Specify what the reviewer sees and what the apply job verifies.

Create a failure table for missing artifact, digest mismatch, expired approval, stale plan and changed source revision. Every case must stop deployment and require an explicit recovery path.

## Exercise 4: Model environment promotion

Use one source revision for dev, UAT and production, but define separate backend, state, variables, identity and plan per environment. Explain why promoting source is valid while promoting the saved plan is not.

## Exercise 5: OIDC and least privilege review

Write separate permission matrices for:
- pull-request validation,
- dev deployment,
- UAT deployment,
- production deployment,
- state recovery.

Constrain federated identity subjects by repository and protected environment or branch. Identify which job requires `id-token: write`. Do not grant that permission to the whole workflow without a concrete reason.

## Exercise 6: Concurrency and locking

Define a GitHub Actions concurrency group for each state boundary. Then explain what the backend lock protects, what GitHub concurrency protects, and what neither protects (for example, out-of-band cloud changes or stale plans).

Write a stale-lock decision tree. Force-unlock must require evidence that the original operation is no longer active.

## Exercise 7: Failure injection and recovery design

For each scenario, document detection, evidence, stop condition, investigation, recovery and re-approval:
- provider API success followed by runner crash,
- partial apply failure,
- expired saved plan,
- missing artifact,
- identity federation succeeds for backend but fails for provider,
- concurrent state update,
- lock owner disappears.

Do not prescribe blind re-apply or automatic rollback.

## Exercise 8: Build a controlled benchmark protocol

Compare two pipeline designs only after defining a baseline. Hold runner class, Terraform version, provider lock file, root configuration, state fixture, network path, API quotas and cache policy constant. Run repeated trials in alternating order. Capture total duration and phase durations, queue time, provider requests, throttling, CPU and memory. Report medians and dispersion. If the workload or environment differs, do not claim an improvement.

## Deliverables

- Trust-boundary diagram.
- Environment promotion matrix.
- Plan artifact metadata contract.
- Workflow permission matrix.
- State-scoped concurrency design.
- Failure and recovery decision table.
- Policy-gate decision table for unknown values.
- Benchmark protocol with no fabricated measurements.
- Adversarial review responses.

## Evidence standard

Distinguish a workflow design from a workflow that has actually run. A YAML file that parses does not prove OIDC trust, backend RBAC, state locking, environment approvals or safe recovery. Those require separate disposable integration tests and cloud-side evidence.