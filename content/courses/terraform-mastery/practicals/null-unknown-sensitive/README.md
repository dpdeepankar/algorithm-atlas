# Null, unknown and sensitive value lab

## Purpose

Observe a known null, a provider-generated unknown value, and sensitivity/ephemerality as separate Terraform concepts. The fixture uses only the built-in `terraform_data` resource and makes no cloud API calls.

## Requirements

Terraform CLI 1.10 or later. The ephemeral variable is intentionally not passed to a persistent resource argument. This lab does not demonstrate a provider-specific write-only argument because that capability is defined by individual provider schemas.

## Run

```bash
terraform init
terraform fmt -check
terraform validate
terraform plan
terraform apply
terraform plan
```

Inspect the first plan: the producer ID is unknown until apply, and the consumer input depends on it. After apply, inspect the next plan and observe that the value is now known in state. The optional label remains null unless supplied.

## Exercises

1. Run with `-var='optional_label=blue'` and compare the input shape.
2. Add a resource whose `for_each` keys depend on `terraform_data.producer.id`. Explain why Terraform cannot determine the instance addresses during planning.
3. Pass a dummy value to `short_lived_demo_token` and inspect only the boolean output. Never print the token itself.
4. Remove `ephemeral = true` from the token variable in a disposable branch and explain the persistence implications if it is referenced by a persistent resource argument.
5. Research a provider resource that supports a write-only argument. Record its minimum Terraform version, exact schema field, rotation/version behaviour and whether the provider has an ephemeral source for the value. Do not invent support based on another provider.

## Safety

Do not use real credentials. State and plan files are sensitive even when the CLI redacts values. Use a disposable local directory and remove its state after the exercise.
