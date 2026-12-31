# Terraform dependency and lifecycle lab

This disposable fixture uses Terraform's built-in `terraform_data` resource. No cloud account or external provider is required.

## Initial run

```bash
terraform init
terraform fmt -check
terraform validate
terraform plan -out=tfplan
terraform graph
terraform show tfplan
terraform apply tfplan
terraform state list
```

Inspect the graph and identify the dependency from `terraform_data.dependency` to `terraform_data.workload`.

## Trigger replacement

```bash
terraform plan -var='release_generation=2' -out=replace.tfplan
terraform show replace.tfplan
```

Explain why the release marker and workload are replaced. Apply only after reviewing the saved plan:

```bash
terraform apply replace.tfplan
terraform state list
```

## Adversarial exercises

- Remove the explicit `depends_on` and add a real attribute reference to demonstrate an implicit dependency. Compare graph output.
- Add a deliberately redundant dependency and explain why it is unnecessary.
- Set `dependency_label=""` and inspect the precondition failure.
- In a disposable branch, add a resource with `prevent_destroy = true`, then plan its removal. Explain why removing the entire resource block also removes the guardrail.
- Review why `ignore_changes` should be narrowly scoped and why create-before-destroy may fail for globally unique names or quota-bound resources.

## Cleanup

```bash
terraform destroy
terraform state list
```

Do not use this fixture against shared or production state. Keep state and plan files out of version control.
