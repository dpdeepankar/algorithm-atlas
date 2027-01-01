# Practical: Reusable Module Composition and Contracts

## Objective

Design and validate a small reusable Azure capability module and two representative root consumers. Use fictional identifiers and local validation only. No Azure deployment or production state is required.

## Exercise 1: contract inventory

Choose a resource-group or virtual-network capability. Write the consumer intent, required inputs, optional inputs, safe defaults, validation invariants and outputs. For each field, explain why it is part of the public API.

Deliverable: contract table with type, requiredness, sensitivity, validation and compatibility notes.

## Exercise 2: separate root and child responsibilities

Create a root/child responsibility matrix. Root owns backend, subscription selection, provider configuration, environment values and deployment composition. Child owns the reusable resource capability and its narrow outputs. Explain exceptions and why they are justified.

## Exercise 3: provider mapping

Create a root with an aliased AzureRM provider and pass the alias explicitly to a child module. Verify the module declares its provider requirement but does not configure credentials. Explain why alias mapping does not itself isolate permissions.

## Exercise 4: consumer contract tests

Build two minimal consumer fixtures with different naming, tags and regions. Validate both against the same module version. Include a negative input case and capture the expected validation diagnostic. Do not treat successful `terraform validate` as proof of remote API acceptance.

## Exercise 5: compatibility review

Propose one additive minor-version change and one breaking change. Record impact on inputs, outputs, provider constraints and resource lifecycle. Draft a migration example and identify plan actions that must be reviewed for replacement.

## Exercise 6: output minimization

Replace broad object outputs with stable identifiers and explicitly required metadata. Explain how remote-state consumers are affected and what backend access they need. Never place credentials or secret material in outputs.

## Exercise 7: adversarial review

Review a mega-module with many booleans, embedded credentials, provider configuration and floating production source. Produce findings ranked by security, compatibility and operational risk, then redesign the contract.

## Evidence package

- Module contract table.
- Root/child responsibility matrix.
- Provider alias mapping.
- Two consumer fixtures and negative validation case.
- Compatibility and migration note.
- Minimal output contract.
- Adversarial findings.

## Performance protocol

If comparing inline configuration and a module abstraction, hold Terraform/provider versions, runner, root graph, state fixture, backend, cache and variables constant. Run repeated trials. Record median/p95 init and plan time, graph size and provider requests. Separate noise and queue time. This practical contains no benchmark result.

## Completion standard

The module must have a coherent capability contract, explicit provider ownership, narrow outputs, documented compatibility and consumer-oriented tests. A folder containing resources is not sufficient evidence of a reusable module.
