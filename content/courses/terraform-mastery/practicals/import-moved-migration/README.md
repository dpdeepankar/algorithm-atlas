# Import and state migration practical

## Purpose

This lab demonstrates an address refactor using a declarative `moved` block with Terraform's built-in `terraform_data` resource. It does not call a cloud API. The import and cross-state sections are controlled design exercises because a real import requires a provider-specific remote object and identity.

## Prerequisites

Terraform 1.7 or later. Use a new disposable directory and local state. Never run this fixture against shared state.

## Exercise A: moved block

1. Run `terraform init`, `terraform fmt -check`, `terraform validate`.
2. Temporarily remove the `moved` block and rename `terraform_data.legacy_service` to `terraform_data.service` in configuration. Do not apply. Observe that Terraform cannot infer the rename from text alone.
3. Restore the original resource address and the provided `moved` block.
4. Run `terraform plan`. The expected outcome is an address move, not remote destroy/create. The fixture starts with an empty state, so to observe a real move, first use a temporary initial configuration containing only `terraform_data.legacy_service`, apply it locally, then switch to the final fixture and plan.
5. Confirm the plan does not propose replacement. Apply only in this disposable directory.

## Exercise B: configuration-driven import design

For a real provider resource, document:
- Exact provider and version.
- Importable resource type and provider-specific ID/identity.
- Destination resource configuration.
- Expected import plan.
- Which attributes could cause update or replacement after import.
- Who owns the object before and after adoption.

Do not use a guessed ID or duplicate an existing state binding. A plan that proposes unexpected changes is a stop condition.

## Exercise C: cross-state migration tabletop

Create a source/destination runbook using Terraform 1.7+:
1. Freeze both pipelines and confirm no active applies.
2. Back up both states securely.
3. Add a source `removed` block with `destroy = false`.
4. Add destination resource and import blocks.
5. Review source removal plan, apply and verify source no longer owns the address.
6. Review destination import plan, apply and verify exactly one binding.
7. Define the recovery procedure if destination import fails before pipelines resume.

## Safety

Never use production IDs, credentials or remote backends in this lab. State backups and saved plans may contain secrets. The tabletop is not evidence of a live cloud migration; record actual provider acceptance tests separately.
