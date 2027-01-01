# Practical: Terraform Resource Addresses and Safe Refactoring

## Objective

Use disposable local Terraform state to understand address grammar, repeated instances, module paths and migration behaviour. No Azure subscription or production state is required.

## Safety rules

- Work in a new temporary directory and local backend.
- Never copy production state into this lab.
- Do not run state mutation commands against a real workspace.
- Save plan output locally and inspect it before applying.
- Use `terraform_data` so the exercises do not create cloud infrastructure.

## Exercise 1: singleton and repeated instances

Create a root module with one singleton `terraform_data` resource, one count-based resource and one for_each resource:

```hcl
resource "terraform_data" "single" {
  input = "singleton"
}

resource "terraform_data" "counted" {
  count = 3
  input = "worker-${count.index}"
}

variable "services" {
  type    = set(string)
  default = ["api", "billing", "worker"]
}

resource "terraform_data" "named" {
  for_each = var.services
  input    = each.key
}
```

Run `terraform init`, `terraform apply` and `terraform state list`. Record every address. Explain why the counted instances use integer keys and named instances use string keys.

## Exercise 2: inspect a keyed instance

Run:

```bash
terraform state show 'terraform_data.named["billing"]'
```

Remove the quotes around the full address and observe shell behaviour on your platform. Record why shell quoting is part of safe operational practice, not Terraform address grammar itself.

## Exercise 3: count index instability

Change the counted input list to a list of meaningful names and derive count from its length. Change the input order and inspect the plan. Then compare with a map/set-based for_each design. Do not claim one is universally faster. Explain the identity and replacement/update differences visible in the plan.

## Exercise 4: module path

Move a resource into a child module without a moved declaration. Inspect the plan, but do not apply. Add a moved block mapping the exact root address to the module-qualified address. Re-run the plan and record whether Terraform proposes preserving the binding. Explain why the moved declaration must be processed in every relevant state lineage.

## Exercise 5: keyed instance rename

Rename a for_each key from `billing` to `payments`. First inspect the plan without a migration mapping. Then add an instance-level moved declaration and inspect the plan again. Verify that the old and new addresses refer to the intended same logical service.

## Exercise 6: state ownership tabletop

Draw two independent backend/state boundaries. A remote object currently bound in state A must move to state B. Design a handoff with a backup, change freeze, removal from A without remote destruction, import into B, verification plan and ownership confirmation. Identify the unsafe interval in which both states might believe they own the object.

## Exercise 7: address-focused plan review

Create a plan file and inspect it using `terraform show -json`. List the resource addresses, actions and replacement reasons. Treat the plan as sensitive: do not commit it or upload it to a public artifact store. Explain why plan JSON is useful for tooling but still requires version-aware consumers.

## Adversarial checklist

Before approving an address migration, verify:

- Correct backend, workspace and subscription/account.
- Old and new addresses are exact, including every module and instance key.
- Stable for_each keys are known during planning.
- Moved declarations cover the intended state histories.
- No duplicate state ownership exists.
- The plan does not contain unintended destroy/create actions.
- Any import target matches the actual remote identity.
- State backups and recovery steps are available.

## Performance evidence protocol

If comparing count and for_each plan behaviour, use the same Terraform version, provider lock file, state fixture, machine, backend and API conditions. Run repeated trials, record median and tail latency, provider request counts and plan action counts. Separate local graph/evaluation time from remote API latency. This lab does not supply benchmark results.

## Completion evidence

Submit the address inventory, before/after plan excerpts with sensitive data removed, moved-block mapping, state ownership handoff diagram and adversarial review notes. A successful `terraform validate` alone is not evidence that a migration is safe.
