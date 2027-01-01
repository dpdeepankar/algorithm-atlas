# Provider architecture, schema and RPC investigation lab

## Objective

Inspect a real provider's published schema and map practitioner-facing Terraform operations to provider framework methods and protocol boundaries. Then design a small provider resource contract and a test plan. This lab is an investigation and contract-design exercise; it does not claim to implement or acceptance-test a production cloud provider.

## Prerequisites and safety

- Terraform CLI installed locally.
- A disposable directory and a provider already used by a non-production configuration, or a local example provider source checkout.
- No production credentials. Do not copy state, plans or provider logs containing secrets into the repository.
- Record exact Terraform and provider versions.

## Part A: inspect schema exposed to Core

1. Initialise a disposable configuration using a pinned provider version.
2. Run `terraform providers schema -json > provider-schema.json`.
3. Inspect provider configuration, one managed resource and one data source.
4. For each selected attribute, record type, required/optional/computed behaviour, sensitivity and nested shape.
5. Compare the JSON schema with the provider's source declarations and note any framework validators or plan modifiers.
6. Delete the generated JSON if it contains internal names or metadata not approved for publication. Never commit credentials or state.

Questions:
- Which schema properties can Core use before contacting the remote service?
- Which constraints are local and which require remote API validation?
- Does a Sensitive field still require state and backend protection?
- What compatibility risk follows from changing an attribute's type or requiredness?

## Part B: map command to provider behaviour

Create a table for validate, plan and apply. For each command, identify the relevant protocol interaction, framework method, and evidence you could observe. Use the framework RPC reference rather than guessing the exact sequence for every provider.

At minimum investigate:
- GetProviderSchema and validation RPCs.
- ConfigureProvider.
- ReadResource and ReadDataSource.
- PlanResourceChange and plan modifiers.
- ApplyResourceChange and Create/Read/Update/Delete methods.

Mark any sequence details that vary by Terraform CLI, protocol or framework version.

## Part C: design a resource contract

Design a hypothetical `example_workspace` resource backed by one API object. Include:
- Stable remote identity and import strategy.
- Required, optional and computed attributes.
- Sensitive fields and explicit persistence implications.
- Create, read, update and delete semantics.
- Eventual-consistency handling.
- Diagnostics for invalid input, 403, 404, 429, timeout and 5xx.
- Idempotency or reconciliation strategy for ambiguous create outcomes.

Do not combine unrelated membership or audit APIs into the resource unless you can defend a single remote lifecycle boundary.

## Part D: testing matrix

Specify unit, framework, protocol/server and acceptance tests. Include:
- Schema and validator tests.
- Plan modifier tests for known, null and unknown values.
- API request and response conversion tests.
- Cancellation and timeout tests.
- Permanent versus transient error classification.
- Import and read-after-create behaviour.
- Terraform CLI/protocol compatibility matrix.
- Isolated acceptance-test cleanup and cost controls.

For every test, state what it proves and what it cannot prove. A mock HTTP server does not prove cloud IAM propagation, eventual consistency or production performance.

## Part E: adversarial review

A proposed provider logs raw HTTP responses, retries every error, constructs a new client per resource call and marks all strings Sensitive. Identify at least six defects. Propose a safer design with redacted diagnostics, bounded retry classification, reusable clients, least-privilege identity and meaningful schema semantics.

## Evidence checklist

- [ ] Terraform CLI and provider versions recorded
- [ ] Schema inspection captured without secrets
- [ ] Three command-to-RPC mappings with version caveats
- [ ] Resource contract and import semantics
- [ ] Error classification and retry policy
- [ ] Test matrix with explicit evidence boundaries
- [ ] Security review of logs, state and credentials
- [ ] Adversarial review and design decision
- [ ] Cleanup of generated schema, state and plan artifacts

## Completion standard

You can explain the Core/provider process boundary, interpret a real provider schema, map framework methods to protocol responsibilities, defend a resource lifecycle boundary and distinguish mock evidence from acceptance evidence.
