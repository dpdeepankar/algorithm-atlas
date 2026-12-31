# Terraform validation and conditions practical

## Purpose

Exercise input validation, a blocking precondition, a result postcondition and a non-blocking check using Terraform's built-in `terraform_data` resource. No provider installation or cloud API access is required.

## Run

```bash
terraform init
terraform fmt -check
terraform validate
terraform plan
terraform apply
```

## Experiments

1. Run with `-var='environment=qa'`. Confirm variable validation rejects the value.
2. Run with `-var='environment=prod' -var='replica_count=1'`. Confirm the production precondition blocks the resource operation.
3. Run with `-var='replica_count=1'` in dev. Observe that the check reports a warning rather than acting as a hard gate.
4. Run with `-var='endpoint=http://service.example.invalid'`. Inspect the postcondition failure. Because the resource is local terraform_data, no cloud resource is created, but reason about why a real remote resource postcondition failure would not roll back earlier actions.
5. Change the endpoint to HTTPS and apply successfully.

## Evidence to record

For each experiment, record the exact command, Terraform CLI version, exit status, and relevant redacted output. Do not claim that a successful plan proves apply-time postconditions will pass.

## Safety

Use disposable local state. The fixture is designed for language and evaluation semantics, not for validating a real provider's cloud-side behaviour.
