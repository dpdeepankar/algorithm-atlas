# Functions and templates practical

## Purpose

Explore deterministic naming, type-safe collection transforms, merge precedence, structured encoding and template rendering. The fixture uses Terraform's built-in `terraform_data` resource and makes no cloud API calls.

## Requirements

Terraform CLI 1.5 or newer. Run from this directory with a disposable local state.

## Commands

```bash
terraform init
terraform fmt -check
terraform validate
terraform plan -var='environment=dev' -var='application_name=Search API'
terraform apply -auto-approve -var='environment=dev' -var='application_name=Search API'
terraform output configuration
```

## Exercises

1. Override `owner` in application tags. Explain which value wins and why.
2. Add a conflicting `managed_by` application tag. Confirm the final enforced platform layer wins.
3. Change feature-set order in the input. Explain why sorted output remains stable.
4. Add a template variable and pass it explicitly. Do not read an undeclared ambient environment variable.
5. Try an unsupported environment and inspect variable validation.
6. Increase replicas outside the accepted range and confirm the contract rejects it.
7. Replace deterministic naming with `timestamp()`. Explain the plan stability and identity risks. Do not keep the impure variant in the final fixture.
8. Add a large `setproduct` example on paper and calculate the resulting cardinality before creating resources.

## Measurement discipline

This lab makes no performance claim. If comparing expression variants, keep Terraform binary, provider lock file, state, backend, runner, concurrency and input cardinality fixed. Record repeated plan/apply durations and report variance. Do not infer speed from line count.

## Safety

No provider beyond Terraform's built-in functionality is required. Do not add credentials or secret values to templates, outputs or state-backed resource arguments.
