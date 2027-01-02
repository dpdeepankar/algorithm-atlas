# Practical: Composition, Stable Identity and Module Contracts

## Objective

Build a small composable Terraform configuration, then deliberately change its identities and interface. Use a local-only or mocked provider fixture where possible; do not create billable cloud resources without an approved sandbox.

## Exercise 1: Separate capabilities

Create `modules/network` and `modules/application`. The root owns backend and provider configuration. Pass a narrow subnet identifier from network to application. Draw the dependency graph and explain why the child modules share the root state.

## Exercise 2: Compare identity models

Create equivalent instances with `count` and `for_each`. Add an item in the middle of the source list. Save both plans and compare address/action changes. Do not apply destructive plans.

## Exercise 3: Rename a key safely

Rename one `for_each` key. First inspect the unassisted plan. Then add a `moved` block and inspect the new plan. Record whether Terraform proposes an address move or remote replacement and explain provider-specific limitations.

## Exercise 4: Contract validation

Add typed inputs, descriptions and validations. Include invalid fixtures for empty values, malformed identifiers and unsupported combinations. Demonstrate which invariants Terraform can validate locally and which require policy or provider/API checks.

## Exercise 5: Compatibility review

Create v1 and v2 of a sample module. Add an optional input, then make a breaking output/type change. Write a compatibility matrix and migration guide. Test both versions from a representative consumer root.

## Exercise 6: Provider boundary

Pass an aliased provider from the root to a child module. Verify the child declares provider requirements but does not configure credentials or backend. Explain why alias selection is not an authorization boundary.

## Exercise 7: Security inspection

Inspect state and saved plan artifacts for secret exposure. Replace secret inputs with workload identity or secret references where feasible. Document residual exposure and artifact access controls.

## Exercise 8: Adversarial review

Review a mega-module with many boolean switches, nested wrappers and broad remote-state reads. Identify hidden combinations, coupling and least-privilege violations. Propose a smaller capability contract.

## Exercise 9: Measurement protocol

Define a repeatable baseline for two equivalent roots. Fix Terraform/provider versions, runner class, state fixture, cache state and resource count. Run repeated trials and record init, plan and apply separately with median and p95. Do not claim an improvement unless the measurements support it.

## Evidence to retain

- Source and consumer fixture.
- Before/after plan output with secrets redacted.
- Address migration plan.
- Contract compatibility matrix.
- Security review.
- Benchmark protocol and raw measurements, if executed.
- Short decision record explaining when the module should not exist.

## Safety

Use disposable state and non-production credentials. Never apply a plan containing unexpected destroy/replace actions. Do not commit state files, credentials or unredacted plans.
