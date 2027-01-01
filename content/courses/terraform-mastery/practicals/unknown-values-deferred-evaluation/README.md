# Practical: Unknown Values and Deferred Evaluation

## Safety and prerequisites

This lab uses only the built-in `terraform_data` resource and local files. It requires no cloud account, provider credentials, or remote infrastructure. Run it in a disposable directory with a supported Terraform CLI. Record the exact CLI version.

## Part 1: Observe an unknown computed value

Create `main.tf`:

```hcl
terraform {
  required_version = ">= 1.4.0"
}

resource "terraform_data" "producer" {
  input = "producer"
}

resource "terraform_data" "consumer" {
  input = {
    producer_id = terraform_data.producer.id
    known_label = "demo"
  }
}

output "producer_id" {
  value = terraform_data.producer.id
}
```

Run `terraform init` and `terraform plan`. Identify the producer ID as unknown and the label as known. Explain why the consumer can still be planned and why Terraform establishes an implicit dependency.

Save a plan with `terraform plan -out=first.tfplan`, then inspect it with `terraform show -json first.tfplan`. Treat the plan as sensitive material and do not commit it.

Apply only in this disposable directory. Re-plan and compare the now-known values with the earlier unknown markers. Record observations, not assumptions.

## Part 2: Break instance identity deliberately

Add this configuration in a separate disposable directory:

```hcl
resource "terraform_data" "producer" {
  input = "producer"
}

resource "terraform_data" "bad" {
  for_each = toset([terraform_data.producer.id])
  input    = each.key
}
```

Run `terraform plan`. Capture the diagnostic showing that Terraform cannot determine the instance keys during planning. Explain why a dependency edge cannot solve the problem.

Rewrite the design so the key comes from a known variable map and the generated ID is only a value:

```hcl
variable "items" {
  type    = map(string)
  default = {
    api = "container"
    web = "frontend"
  }
}

resource "terraform_data" "good" {
  for_each = var.items
  input = {
    name        = each.key
    description = each.value
    producer_id = terraform_data.producer.id
  }
}
```

Re-run the plan. Explain which values are known and which remain unknown.

## Part 3: Deferred data-source reasoning

Use a data source only when its read arguments genuinely depend on an apply-time value. Document the expected deferred read and downstream unknown values. Do not claim that a built-in local-only fixture reproduces every provider's remote read behaviour. For provider-specific behaviour, use a provider test fixture and cite the provider version and test evidence.

## Part 4: Adversarial policy and security review

Write a short policy decision table for a resource whose encryption setting is unknown at plan time:

- Known enabled: allow.
- Known disabled: deny.
- Unknown: deny or require an explicit, auditable review path.
- Missing/null: apply the platform's explicit default policy; never silently treat it as enabled.

Explain why sensitive redaction does not make a plan file safe to publish.

## Part 5: Controlled performance protocol

Do not claim that reducing unknowns makes Terraform faster without measurements. Define two otherwise equivalent configurations: one with a broad explicit dependency and one with direct data dependencies. Use the same Terraform binary, provider lock file, state fixture, runner class, network path and API quota. Run repeated trials in alternating order. Capture plan wall time, provider request count, throttling, CPU and memory. Report medians and dispersion, retain raw results, and state limitations. If no remote provider is involved, label the exercise a structural analysis, not a performance benchmark.

## Deliverables

- Both configuration variants.
- Sanitised plan excerpts showing unknown and known values.
- A diagnosis of the invalid `for_each` key.
- A corrected configuration using stable keys.
- A policy decision table and security explanation.
- A benchmark protocol with no fabricated results.
- A one-page adversarial review listing failure modes and mitigations.

## Cleanup

In each disposable directory run `terraform destroy` if resources remain, then remove local plan files and state artifacts securely. Never use a production workspace for this lab.
