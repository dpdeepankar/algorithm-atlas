# Practical: Environment Isolation and Multi-Subscription Azure Architecture

## Objective

Design and validate an environment isolation model for dev, UAT and production using fictional Azure subscriptions, disposable Terraform roots and documented identity boundaries. This lab does not require or authorize deployment to real subscriptions.

## Safety rules

- Use fictional subscription and tenant IDs in committed examples.
- Never use production credentials, state or plan artifacts.
- Do not place client secrets or access tokens in Terraform variables, backend files or logs.
- Do not treat a successful dev deployment as proof of prod isolation.
- Provider alias configuration does not grant permissions; validate actual authorization separately.
- Do not apply a saved plan generated for a different environment.

## Exercise 1: topology and threat model

Draw tenant, management-group, subscription, network, state and identity boundaries for dev, UAT, prod and shared platform services. Compare one-subscription, subscription-per-environment and separate-tenant alternatives.

**Evidence:** topology diagram, assumptions, rejected options and residual risks.

## Exercise 2: environment target contract

Create a machine-readable mapping for each environment containing tenant ID, subscription ID, backend identity, provider identity, state key, approval policy and owner. Add validation that rejects missing or contradictory mappings. Explain which values are configuration and which are authenticated facts.

**Evidence:** mapping file, schema or validation logic, and negative cases.

## Exercise 3: explicit provider aliases

Create a root with a default workload provider and a named shared-services alias. Declare `configuration_aliases` in the child module and pass the provider map explicitly. Add a second consumer fixture to demonstrate that the child module does not choose its own subscription.

**Evidence:** root and child snippets, provider mapping table, validation output from local static checks.

## Exercise 4: identity and OIDC design

Design distinct dev, UAT and prod federated workload identities. Specify the issuer, audience and subject claims expected by each trust relationship. Limit production federation to a protected GitHub environment and approved ref strategy. Do not create live credentials.

**Evidence:** trust matrix and threat analysis covering forked pull requests, branch changes and workflow-file modification.

## Exercise 5: negative authorization tests

Define tests that use a dev principal to attempt production backend read and a harmless production-scope API read. Expected outcome is explicit denial. Define a separate positive test for dev. Record principal identity, target, timestamp and result in the evidence template.

If a live Azure tenant is unavailable, provide executable test commands and clearly label results as not run. Never fabricate denial evidence.

## Exercise 6: promotion contract

Design dev → UAT → prod promotion. Each environment must create a fresh plan against its own backend. Bind plan metadata to source commit, Terraform version, provider lockfile digest, backend identifier, subscription, workflow run and artifact digest. Define invalidation conditions.

**Evidence:** sequence diagram, artifact metadata schema and approval rules.

## Exercise 7: failure injection tabletop

Simulate these conditions without cloud changes: wrong subscription selected, wrong backend key, dev identity granted broad permissions, stale plan artifact, changed provider lockfile, and unavailable shared DNS. For each, define detection, fail-closed behavior, recovery owner and audit evidence.

**Evidence:** incident table with trigger, expected control, detection signal and recovery path.

## Exercise 8: adversarial review

Assume an attacker controls a dev workflow. Enumerate access to production state, cloud APIs, shared services, plan artifacts, secrets and approval paths. Rank findings by impact and likelihood, then identify the test or platform evidence that would prove each mitigation.

**Evidence:** threat model, prioritized findings and residual-risk acceptance.

## Benchmark protocol

If comparing topology or pipeline overhead, pin Terraform and provider versions, runner type, root count, state size, module sources, cache settings and concurrency. Run multiple comparable trials. Report median and p95 for queue, init, plan and apply separately, plus API calls, retries, throttling and failures. Separate queue time from execution time. This practical contains no measured benchmark results.

## Completion criteria

The lab is complete only when the topology, target contract, provider alias mapping, identity matrix, negative authorization test plan, promotion contract and adversarial findings agree. Mark any live authorization test that was not executed as pending; diagrams are not proof of enforcement.
