# Apply engine and partial-failure recovery lab

## Goal

Model the apply lifecycle and rehearse evidence-driven recovery. This lab uses a local provider-free fixture to learn graph and state behaviour; it does not claim to reproduce cloud-provider RPC failures or production API semantics.

## Requirements

- Terraform 1.8 or later
- No cloud credentials
- Disposable local directory
- Optional shell tooling for capturing command output

## Fixture

Create three `terraform_data` resources: two independent resources and one dependent resource that consumes an output from the first. Use input variables to make a later plan produce an in-place change. Keep the fixture intentionally small and inspectable.

## Exercise A: normal apply

1. Run `terraform init`, `terraform validate` and `terraform plan`.
2. Save and inspect a plan using `terraform plan -out=review.tfplan` and `terraform show review.tfplan`.
3. Apply the saved plan.
4. Inspect state with `terraform state list` and `terraform show`.
5. Explain which values are stored and why state is not a complete API event log.

## Exercise B: partial progress reasoning

Terraform's local provider-free fixture cannot reliably force a genuine remote partial-apply failure. Do not claim it has done so. Instead, construct an operation timeline on paper:

- Operation A succeeds and returns a remote identity.
- Operation B times out after the service may have accepted its request.
- Operation C depends on A and has not started.
- The process exits before the next plan.

Classify each outcome as definite success, definite failure or ambiguous. Specify what must be inspected in remote service telemetry and Terraform state before recovery.

## Exercise C: stale plan and state lock

1. Save a plan.
2. Change the fixture configuration and apply a different plan.
3. Attempt to reason about the old saved plan. Explain why the prior state snapshot may no longer be current and why the old plan must not be treated as an evergreen deployment instruction.
4. Describe a safe lock-owner investigation. Do not use force-unlock in this local exercise.

## Evidence checklist

- [ ] Terraform version and fixture commit
- [ ] Plan review output with secrets excluded
- [ ] State list before and after apply
- [ ] Operation timeline and outcome classification
- [ ] Explanation of why no rollback is assumed
- [ ] Fresh-plan recovery sequence
- [ ] State-lock ownership investigation steps
- [ ] Cleanup confirmation

## Adversarial review

A teammate proposes force-unlock, rerunning the original plan and manually editing state JSON to save time. Explain the failure modes and provide a safer sequence.

## Cleanup

Remove the local fixture directory after recording non-sensitive evidence. Never commit state files, saved plans, provider logs containing secrets or `.terraform/`.
