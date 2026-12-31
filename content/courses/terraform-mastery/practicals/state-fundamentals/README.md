# Terraform state fundamentals lab

This fixture uses Terraform's built-in `terraform_data` resource. It makes no cloud API calls and requires no external provider.

## Run

```bash
terraform version
terraform init
terraform fmt -check
terraform validate
terraform plan -out=tfplan
terraform show tfplan
terraform apply tfplan
terraform state list
terraform state show 'terraform_data.service["payments"]'
```

The expected addresses are:

- `terraform_data.service["catalog"]`
- `terraform_data.service["payments"]`

## Observe a change

Run:

```bash
terraform plan -var='generation=2'
```

Explain the proposed action and inspect the `terraform_data` resource semantics before applying.

## Address refactor exercise

1. Change the resource label from `service` to `workload`.
2. Add this block before planning:

```hcl
moved {
  from = terraform_data.service
  to   = terraform_data.workload
}
```

3. Run `terraform plan` and confirm Terraform recognizes the address move. Do not remove the moved block until all relevant states have passed through the refactor.
4. Inspect the new address with `terraform state list`.

## Backup and cleanup

For this disposable local fixture only:

```bash
terraform state pull > state-backup.json
terraform destroy
terraform state list
```

Keep `state-backup.json`, `.terraform/`, `terraform.tfstate*` and `tfplan` out of version control. State and plans may contain sensitive data. Never run these exercises against shared or production state.
