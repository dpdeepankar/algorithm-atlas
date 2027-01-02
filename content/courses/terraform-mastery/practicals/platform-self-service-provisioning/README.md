# Practical Lab: Design a Governed Terraform Self-Service Platform

## Objective

Design and validate the control-plane contract and execution boundaries for a fictional multi-team platform. This lab is architecture-first and uses local fixtures only. It does not provision Azure resources or claim cloud authorization evidence.

## Safety boundary

Use fictional tenant names, subscription identifiers and endpoints. Do not add credentials, real state files, production plan files or secrets. Do not run Terraform against a real subscription as part of this lab.

## Exercise 1: Request contract

Create a JSON Schema or equivalent typed contract for a Container App request. Include API version, workload owner, environment, region, tier, ingress, identity mode and data classification.

Add negative cases for:
- Missing owner.
- Unknown environment or region.
- Public ingress with confidential data.
- Caller-supplied backend key, subscription ID, provider block or arbitrary Terraform path.

Explain why syntactic validation is not sufficient for semantic policy.

## Exercise 2: Trusted mapping

Create a fictional mapping from tenant/environment to root path, backend key, subscription alias, workload identity and policy bundle. Ensure request data cannot override the mapping.

Write a decision table showing allowed and denied combinations. Include a test proving that a dev tenant cannot resolve a production root.

## Exercise 3: Module catalogue

Define two catalogue entries with immutable module versions, source digest placeholders, supported Terraform/provider ranges, contract API version, lifecycle status and owner.

Explain how you would verify release provenance and test consumers before changing a golden-path version. Do not invent a digest or claim signature verification unless you actually perform it.

## Exercise 4: Deployment state machine

Model the lifecycle from Queued through terminal states. Define legal transitions, timeout handling, idempotency and operator reconciliation.

Inject a simulated timeout after the apply process starts. Your system must mark the result ambiguous or NeedsReconciliation rather than blindly retrying.

## Exercise 5: State-scoped concurrency

Model two requests targeting the same state and a third targeting an independent state. Show that the first two serialize while the third can proceed.

Document the distinction between orchestration locks and Terraform backend locking. Explain stale lock recovery and why force-unlock requires verifying that no active operation owns the lock.

## Exercise 6: Threat model

For each threat, record attacker capability, asset, attack path, preventive control, detective evidence and recovery:
- Cross-tenant state read.
- Cross-tenant output disclosure.
- Path traversal to an unapproved root.
- Untrusted pull-request execution.
- Mutable module reference changed after review.
- Queue exhaustion or duplicate request replay.

A hidden UI field is not an authorization control. Test the server-side boundary.

## Exercise 7: Policy and approval

Define policy checks for region, public exposure, owner, cost tier and data classification. Specify which changes require human approval and which fail closed.

Bind approval evidence to the request digest, plan digest, source revision, environment and policy version. Explain why approving a PR alone does not approve an environment-specific plan.

## Exercise 8: Observability and SLO design

Define metrics for queue wait, plan duration, approval wait, apply duration, failure rate, lock contention and reconciliation backlog. Propose initial SLO hypotheses but label them as hypotheses until a baseline is measured.

Create a measurement protocol with fixed runner class, Terraform version, provider lock file, fixture size and repeated trials. Report distributions and error rates; do not fabricate timings.

## Exercise 9: Adversarial tabletop

Have a reviewer attempt to:
1. Submit a production request while authenticated only for dev.
2. Replay a completed request with a different payload.
3. Obtain another tenant's output by guessing an ID.
4. Cause two runners to apply the same state.
5. Change a module reference between approval and apply.

For each attempt, capture expected denial or serialization evidence. Record any unresolved control as a gap, not as a pass.

## Deliverables

- Versioned request schema and positive/negative fixtures.
- Tenant/environment trust mapping.
- Module catalogue records.
- Deployment state machine and transition table.
- Threat model with evidence requirements.
- Policy/approval matrix.
- Observability/SLO proposal and benchmark protocol.
- Short architecture decision record explaining whether central orchestration is justified.

## Review rubric

A strong submission:
- Separates control plane from execution plane.
- Does not trust caller-supplied root, backend, identity or subscription values.
- Uses immutable module references and binds approval to exact plan provenance.
- Enforces tenant isolation in backend and cloud authorization, not merely in UI code.
- Handles ambiguous apply outcomes through reconciliation.
- Scopes concurrency to state boundaries.
- Defines measurable service indicators without inventing results.
- Identifies when a simpler template or pull-request workflow is preferable.
