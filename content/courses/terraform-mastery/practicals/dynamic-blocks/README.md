# Dynamic nested blocks lab

## Goal

Generate repeatable Azure Network Security Group `security_rule` blocks from a typed map. This fixture validates provider schema and configuration only. It does not create Azure resources.

## Requirements

- Terraform CLI 1.5 or later.
- Network access to download the pinned AzureRM provider.
- No Azure login is needed for schema validation. Do not run `terraform apply`.

## Run

```bash
terraform init
terraform fmt -check
terraform validate
terraform plan
```

The plan should show one NSG with a generated `allow_https` nested rule. It is a local plan; no Azure mutation occurs.

## Adversarial exercises

1. Add a second rule with a distinct priority.
2. Reuse priority 110 and confirm validation rejects the contract.
3. Use an unsupported direction and inspect the error.
4. Replace the map with a list and compare identity and readability.
5. Attempt a dynamic `lifecycle` block and observe the unsupported design.
6. Add an overly broad source range. Explain why schema validity is not security approval.
7. Compare inline nested rules with standalone rule resources. Do not mix ownership styles for the same rules.

## Safety

The subscription ID is a placeholder. The lab does not authenticate, plan against Azure, or apply. Provider schema validation is not Azure API validation. Keep it separate from real subscriptions and never apply it.
