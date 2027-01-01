# Planning engine and proposed-change lab

## Goal

Learn to interpret Terraform plans as structured proposed transitions rather than text diffs. This lab uses the built-in `terraform_data` resource and requires no cloud account.

## Requirements

- Terraform 1.8 or later
- No third-party provider or cloud credentials
- Run in this disposable directory only

## Fixture

The companion `main.tf` contains a small graph:
- a stable `terraform_data` resource with an input value,
- a dependent resource that consumes its output,
- an independent resource,
- a variable that changes one input deterministically.

## Experiments

1. Run `terraform init`, `terraform validate` and `terraform plan`. Record the initial create actions.
2. Apply only in this disposable local fixture, then create a saved plan after changing the input variable.
3. Inspect the human-readable plan and `terraform show -json` output. Identify action arrays, before/after values, unknown values and sensitive metadata.
4. Change an input consumed by a dependent resource. Explain which values are known before apply and which are deferred.
5. Remove a resource from configuration and inspect the planned delete. Do not apply destructive experiments outside the disposable fixture.
6. Use `terraform plan -refresh-only` to understand the separate refresh-only workflow. Explain why it is not a repair operation.
7. Compare a normal plan with a saved plan apply workflow. Explain why stale plans must be regenerated.

## Plan artifact handling

Saved plans and JSON output may contain sensitive state-derived values. Keep them local, restrict file permissions, and remove them after the experiment. Never commit `tfplan`, state files, or raw plan JSON.

## Evidence checklist

- [ ] Terraform version and fixture commit
- [ ] Initial create plan and action classification
- [ ] Update plan with before/after interpretation
- [ ] At least one unknown value explained
- [ ] JSON plan action array inspected
- [ ] Refresh-only behaviour explained
- [ ] Saved-plan confidentiality risks documented
- [ ] No cloud credentials or production state used

## Adversarial review

A reviewer says: "The plan output redacts secrets, so uploading the plan file to a public CI artifact is fine." Explain why the conclusion is unsafe and identify the controls required for plan and JSON artifacts.

## Cleanup

Run `terraform destroy` only against this local fixture, then remove the directory. Do not copy state or saved plans into the repository.
