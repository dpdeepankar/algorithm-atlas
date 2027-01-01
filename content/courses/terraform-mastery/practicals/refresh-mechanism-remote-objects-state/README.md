# Refresh mechanism and remote-state reconciliation lab

## Objective

Reproduce the difference between configuration change, out-of-band remote change, confirmed deletion and failed observation. Use local Terraform state and a controlled provider fixture; do not use production credentials.

## Prerequisites

- Terraform CLI; record `terraform version`.
- A disposable directory and local state.
- A `terraform_data` resource for observing ordinary state changes.
- For provider-specific response classification, use a mock HTTP server or provider test fixture that can deterministically return 200, 404, 403, 429, 500 and delayed responses. Label fixture results as simulated API behaviour.

## Part A: observe normal refresh

1. Create and apply a small `terraform_data` configuration.
2. Inspect state with `terraform state show` and `terraform show -json`.
3. Change configuration and run `terraform plan`. Classify the proposed change as configuration-driven, not out-of-band drift.
4. Explain which parts of the plan require provider observations and which values are already known from configuration/state.

## Part B: distinguish drift from state adoption

Use a disposable mock provider fixture with one mutable remote attribute.

1. Apply a baseline resource and record configuration, state and fixture remote value.
2. Change the fixture's remote value without changing HCL.
3. Run a normal plan and record the proposed action.
4. Run `terraform plan -refresh-only` and inspect the proposed state-only change.
5. Apply the refresh-only plan only in the disposable fixture; verify remote value did not change and state now reflects the observation.
6. Run a normal plan again. Explain why configuration may now propose restoring the original value.

Do not claim that `terraform_data` reproduces a cloud provider's remote API semantics; it does not.

## Part C: classify provider responses

Create a test matrix for the fixture:

| Response | Observation classification | Expected provider behaviour |
|---|---|---|
| 200 with valid object | Successful read | Refresh schema values |
| Documented 404 | Confirmed absence | Clear identity according to resource contract |
| 403 | Authorization failure | Diagnostic; do not clear identity |
| 429 | Throttled | Bounded retry if supported; respect Retry-After |
| 500 | Server failure | Diagnostic/retry only under bounded policy |
| Timeout | Unknown outcome | Preserve identity; report failed observation |
| Delayed 404 after create | Possible propagation delay | Resource-specific bounded waiter if documented |

Implement tests for the provider fixture if the repository includes provider code; otherwise submit a test design and deterministic response transcript. Do not present a mock as proof of real cloud behaviour.

## Part D: adversarial recovery tabletop

Scenario: refresh returns successful reads for 7 of 10 resources, 2 throttles and 1 authorization error. Decide whether to apply a refresh-only plan. Record what is known, what is unknown, which credentials and API scopes must be checked, and how to avoid adopting a misleading partial picture.

Second scenario: a resource returns not-found in the configured subscription but exists in another. Investigate provider alias, tenant, subscription and endpoint before treating it as deleted.

## Part E: performance evidence design

Define a baseline with Terraform/provider versions, backend, state size, resource count, runner, region, network path, API quota, concurrency and repeated run count. Measure total plan duration, per-resource read latency, retry count, 429 rate and p50/p95 latency. Change one variable at a time. No performance claim is accepted without comparable measurements and disclosed error rates.

## Deliverables

- Redacted configuration and command transcript.
- Before/after state metadata and selected non-sensitive attributes.
- Drift classification worksheet.
- Provider response test matrix and test evidence.
- Recovery decision record.
- Benchmark protocol with baseline fields; do not invent results.

## Adversarial checks

- Could a 403 be misclassified as deletion?
- Could a transient 404 trigger destructive recreation?
- Could `-refresh=false` conceal a critical remote change?
- Could retry storms worsen API throttling?
- Could refresh-only apply adopt an unapproved operator change?
- Could state or provider logs expose sensitive values?

## Evidence boundary

This lab validates local state workflow and deterministic fixture reasoning. It does not validate Azure eventual consistency, Azure RBAC, provider acceptance behaviour or production API quotas. Those require disposable cloud integration tests with recorded versions, identities, request IDs and cleanup evidence.
