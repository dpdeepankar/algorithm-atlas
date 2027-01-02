# Practical: Remote Backend Architecture, Locking and Access Control

## Objective

Design and validate a remote state backend for an enterprise Azure platform using disposable state only. The lab separates Terraform backend access from provider resource permissions and treats locking and recovery as failure scenarios that must be rehearsed.

## Exercise 1: initialization boundary

Create a minimal root module with an empty `azurerm` backend block. Document which values must be known during `terraform init`, which values can be supplied through partial backend configuration, and why variables/data sources cannot supply backend coordinates.

**Evidence:** annotated configuration and initialization sequence.

## Exercise 2: backend configuration hygiene

Create a non-secret backend configuration file for a disposable environment. Inspect the initialized working directory and identify which local metadata must be protected. Demonstrate that no credential is committed or passed on a command line.

**Evidence:** redacted configuration review and secret-handling checklist.

## Exercise 3: identity and permission separation

Build a matrix with separate columns for blob data-plane access, lock operations and Azure resource-management permissions. Design an OIDC trust boundary for a protected production environment. Include negative cases for an untrusted branch, wrong repository and wrong audience.

**Evidence:** trust-condition matrix and least-privilege role matrix. Do not grant roles in a real subscription for this exercise.

## Exercise 4: lock investigation

Use a disposable backend or a recorded/simulated lock event. Identify backend key, lock ID, actor, workflow and operation state. Write stop conditions that prohibit force-unlock while a writer may still be active.

**Evidence:** lock triage runbook and recovery decision tree.

## Exercise 5: version recovery

Enable or model blob versioning and soft delete in a disposable storage environment. Select a prior state version and explain how to reconcile its lineage and serial with the current infrastructure before resuming applies.

**Evidence:** recovery test plan, verification checklist and rollback decision record. Do not restore production state.

## Exercise 6: backend migration rehearsal

Migrate a disposable state between two backend keys. Freeze writers, back up state, verify destination access, run migration, inspect state metadata, and run a plan from the destination root. Record expected outcomes and stop conditions.

**Evidence:** migration log with secrets redacted and before/after plan review.

## Exercise 7: reliability and performance experiment

Define a controlled experiment for backend initialization and state operations. Keep Terraform/provider versions, runner, region, network path, state fixture and concurrency constant. Record raw timings, lock wait, retries, errors, median and p95. Leave result fields blank until trials are actually executed.

**Evidence:** reproducible protocol and empty measurement template.

## Exercise 8: adversarial design review

Review a proposed design using one storage key across dev, UAT and production, broad storage roles and a force-unlock timeout. Identify attack paths and operational failure modes. Replace them with enforceable identity, RBAC, workflow and recovery controls.

**Evidence:** findings ranked by severity, remediations and negative-test cases.

## Completion standard

A passing submission proves the initialization boundary, credential hygiene, backend/provider permission separation, environment-scoped identity, safe lock triage, recoverable state versioning, rehearsed migration and a controlled measurement protocol. No production state or infrastructure may be changed.
