# Advanced types and collections lab

## Goal

Use a typed input contract, filter enabled services, build stable map identities, and inspect how collection transformations affect the planned values. This fixture uses Terraform's built-in `terraform_data` resource only. It makes no cloud API calls.

## Requirements

- Terraform CLI 1.5 or later.
- Run from this directory, not from a shared or production workspace.

## Run

```bash
terraform init
terraform fmt -check
terraform validate
terraform plan -var='services={api={image="example/api:v1",cpu=1,memory="1Gi",common_tags={team="search"}},worker={image="example/worker:v1",cpu=0.5,memory="0.5Gi",enabled=false}}'
```

Expected reasoning:
- Only `api` is present in `terraform_data.service_contract` because `worker.enabled` is false.
- The resource address is keyed by the stable service key, not list position.
- `service_key` and `environment` tags override earlier tag maps because they are merged last.
- The subnet list is flattened and projected into a map by subnet name.

## Adversarial exercises

1. Add two services with the same display name but different map keys. Explain why the stable key still distinguishes Terraform instances.
2. Set CPU to zero and confirm variable validation rejects the input.
3. Set memory to an unsupported value and inspect the validation error.
4. Set `enabled = false` on every service. Explain the difference between an empty desired instance set and destroying existing instances after a previously applied configuration.
5. Add the same tag key to `platform_tags` and `common_tags`. Verify merge precedence.
6. Change a map key after applying. Inspect the address change and explain why a state migration may be required if the real object identity is unchanged.

## Safety

Use a disposable local directory and state. Do not point this exercise at shared remote state. The fixture demonstrates data modelling and Terraform addresses; it does not provision a real application platform.
