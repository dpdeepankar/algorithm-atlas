# State internals, serialization and recovery lab

## Objective

Inspect a disposable Terraform state, identify its metadata and resource bindings, and rehearse safe backup, stale-state and recovery decisions. This lab uses local disposable state only. Do not use production state or credentials.

## Prerequisites

- Terraform CLI installed; record `terraform version`.
- A disposable working directory with a simple `terraform_data` resource.
- No cloud credentials required.
- A protected local directory for temporary state exports.

## Part A: create and inspect a state snapshot

1. Create a minimal configuration with a named `terraform_data` resource and a variable-controlled input.
2. Run `terraform init`, `terraform plan` and `terraform apply`.
3. Run `terraform state list` and `terraform state show terraform_data.example`.
4. Run `terraform state pull` into a protected file. Inspect only the top-level `version`, `terraform_version`, `lineage` and `serial` fields. Do not paste the full file into a ticket or repository.
5. Run `terraform show -json` and compare its documented inspection shape with the raw snapshot. Explain why the two representations must not be treated as interchangeable APIs.

## Part B: observe serial progression

1. Record the initial lineage and serial.
2. Change the resource input and apply.
3. Pull state again and record the new serial.
4. Explain why lineage should remain stable while serial advances for a persisted state change.
5. Repeat a no-op plan/apply and observe whether a new snapshot is actually persisted. Do not assume every command increments serial.

## Part C: model stale and unrelated snapshots safely

Do not push either candidate. Make protected copies of the two snapshots and create a worksheet:

| Candidate | Lineage | Serial | Provenance | Decision |
|---|---|---:|---|---|
| Current | observed | observed | current backend | reference |
| Older same lineage | same | lower | known backup | stale candidate |
| Different lineage | different | arbitrary | separate disposable state | unrelated |

Explain why a lower serial with matching lineage is stale, and why a higher serial with different lineage is not newer. Never use `-force` in this lab.

## Part D: recovery tabletop

Simulate an interrupted apply with a written event log: one resource operation completed remotely, the next timed out, and state persistence is uncertain. Build a recovery decision tree:

- Freeze additional writers.
- Preserve backend snapshot and logs.
- Identify lock owner and operation status.
- Inspect remote objects read-only.
- Establish which operations are reflected in durable state.
- Choose refresh, import, supported state repair or backend restore based on evidence.
- Generate and review a fresh plan before apply.

Your report must distinguish confirmed facts, hypotheses and unknowns. A timeout is not proof that the remote operation failed.

## Part E: backend migration design

Write a migration runbook for moving a disposable state to a new backend. Include source/destination identity checks, exclusive writer control, backup, destination preconditions, supported `terraform init -migrate-state` workflow, verification plan, rollback criteria and audit evidence. Do not execute a production migration.

## Adversarial checks

- What if the destination already contains a different lineage?
- What if a force-unlock is issued while the original runner is still active?
- What if the highest-serial backup belongs to the wrong workspace?
- What if a state export is uploaded to a broadly readable CI artifact?
- What if state restore makes Terraform propose replacement of a resource that still exists?

For each, identify the failure mode, detection signal, containment and recovery evidence.

## Deliverables

Submit a redacted worksheet containing Terraform version, state metadata, command transcript with sensitive values removed, recovery decision tree and migration runbook. Do not submit raw state or plan files.

## Evidence standard

This lab validates local state inspection and reasoning only. It does not validate remote backend locking, Azure Blob lease behaviour, HCP Terraform version history or disaster recovery. Those require separate disposable-backend integration tests. No performance improvement may be claimed without a baseline and repeated comparable measurements.
