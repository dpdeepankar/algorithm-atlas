# Practical: Module Versioning, Compatibility and Consumer Upgrade Engineering

## Safety and objective
Use local/disposable Terraform roots and fictional identifiers. Do not publish a real module, mutate production state or include credentials. The goal is to produce release evidence and demonstrate consumer impact.

## 1. Contract inventory
Inventory inputs, defaults, validation, outputs, sensitivity, provider requirements, resource addresses, Terraform floor and documented behavior. Mark each item public/private and identify compatibility obligations.

## 2. Source selection experiment
Compare a registry version constraint, Git tag and full commit SHA. Record what can move, how a consumer resolves it, and which provenance evidence is available. Do not assume tags are immutable.

## 3. Change classification
Classify input removal, optional input addition, changed default, output semantic change, provider floor increase and resource rename. For each, state patch/minor/major and show a consumer impact scenario.

## 4. Address migration fixture
Create a disposable module resource, apply locally, rename its address and add a moved block. Capture the plan proving the intended object is moved rather than destroyed/recreated. Remove the moved block only under a documented compatibility policy and tested version boundary.

## 5. Consumer compatibility matrix
Create minimal and production-like consumers. Test supported Terraform CLI/provider combinations actually available in the lab. Record exact versions, init/validate/test results and unsupported combinations. Do not label untested combinations supported.

## 6. Release pipeline threat model
Map permissions for pull_request, protected branch, tag and registry publishing. Demonstrate on paper how a fork PR, compromised action or moved tag could reach publishing credentials. Define OIDC subject restrictions, environment approval and immutable action pinning.

## 7. Upgrade and recovery rehearsal
Upgrade consumers one at a time. Inspect provider lock-file diffs and plans. Write preconditions, backup requirements, expected plan shape, rollback limitations and forward-fix path. Never apply a saved plan generated against another environment's state.

## 8. Adversarial review
Assume a minor release changes a default to public network access and a patch release widens an IAM role. Identify why semantic labels do not prove safety. Propose release blocking evidence and a consumer communication plan.

## Evidence bundle
Contract inventory; source-selection table; change classification; moved-block plan; compatibility matrix; release threat model; consumer plan summaries; migration/rollback guide; deprecation policy; benchmark protocol.

## Benchmark protocol
Pin CLI/provider/module versions, runner, cache, state size, resource graph and API conditions. Repeat comparable trials; report median/p95 init, plan and apply separately. No measurements are supplied here.

## Completion gate
A release is not ready until consumer fixtures, plan review, provenance, permissions and migration evidence agree. Clearly label every unexecuted test as pending.
