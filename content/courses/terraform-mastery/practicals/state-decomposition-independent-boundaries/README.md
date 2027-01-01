# Practical: Terraform State Decomposition and Independent Boundaries

## Objective

Design state boundaries for a fictional Azure platform and prove that configuration, state, authorization and operational ownership are explicit. Use local fixtures and documented backend assumptions. Do not connect to a production subscription or move real state.

## Exercise 1: inventory and ownership

Create a resource inventory for shared identity, network, platform services and application workloads. For each resource record owner, lifecycle, change frequency, sensitivity, recovery objective, dependencies and blast radius.

**Evidence:** inventory table and ownership map.

## Exercise 2: choose state boundaries

Propose root modules and state objects. Explain every split and every grouping. Reject arbitrary one-state-per-module decomposition. Include production/non-production separation where privilege and recovery differ.

**Evidence:** state-boundary diagram and decision record.

## Exercise 3: dependency contracts

Model a network producer and workload consumer. Publish only the network resource ID and required address metadata. Compare remote state with pipeline output, service catalog and controlled data-source alternatives. Document the backend permissions needed by each.

**Evidence:** dependency graph, interface schema and access matrix.

## Exercise 4: Azure backend threat model

Document storage account/container/key naming, data-plane RBAC, OIDC identity, network restrictions, encryption, versioning/soft delete, logging and recovery. Distinguish state read, state write, lock and cloud resource permissions.

**Evidence:** threat model and least-privilege role matrix.

## Exercise 5: concurrency and lock recovery

Use a disposable backend or simulated runbook. Identify lock owner and operation before proposing recovery. Write a decision tree for active lock, abandoned lock and unknown owner. Include an explicit stop condition that prevents concurrent writers.

**Evidence:** lock investigation runbook. Do not execute force-unlock against shared infrastructure.

## Exercise 6: migration rehearsal

Create two local disposable states and a migration plan for one fictional resource. Record freeze, backups, source unbinding, destination import/move, both plans, ownership approval and rollback. Do not perform a real cloud migration.

**Evidence:** ordered migration checklist and expected plan outcomes.

## Exercise 7: performance experiment design

Compare one-root and decomposed-root designs only if there is a meaningful hypothesis. Hold Terraform/provider versions, runner, backend region, resource fixture, cache and API conditions constant. Repeat trials and record median/p95 plan time, lock wait, refresh request count, graph size and failures. Do not invent measurements.

**Evidence:** reproducible benchmark protocol with blank result fields until measured.

## Exercise 8: adversarial review

Review a design where every module has its own state but a single CI identity has unrestricted access to all states and subscriptions. Rank security, reliability and operational findings. Propose enforceable controls and negative tests.

## Completion standard

A passing design has explicit owners, one-way dependency contracts, least-privilege backend and cloud access, documented locking/recovery, rehearsed migration, and a benchmark protocol. A state diagram alone is not sufficient evidence.
