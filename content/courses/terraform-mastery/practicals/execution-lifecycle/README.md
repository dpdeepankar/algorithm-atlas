# Terraform execution lifecycle lab

This fixture uses Terraform's built-in `terraform_data` resource. It requires Terraform 1.8 or later and no cloud credentials or third-party provider.

## 1. Initialise and validate

Run from this directory:

```bash
terraform version
terraform init
terraform fmt -check -recursive
terraform validate
```

Explain what `init` prepares and what `validate` can and cannot prove. Neither command creates the resources in this fixture.

## 2. Inspect the plan and graph

```bash
terraform plan -out=tfplan
terraform show tfplan
terraform graph
```

Identify the dependency edge from `terraform_data.network` to `terraform_data.application`. The monitoring marker is independent. Explain why graph nodes and edges constrain possible execution order but do not promise a particular wall-clock schedule.

If Graphviz is installed, render the graph:

```bash
terraform graph | dot -Tsvg > graph.svg
```

Do not commit generated plan or graph artifacts unless the exercise explicitly asks for a sanitised diagram.

## 3. Apply the saved plan

```bash
terraform apply tfplan
terraform state list
terraform state show 'terraform_data.application'
```

Explain why the state address is not the same thing as the resource's input value. Confirm that all three resource instances are represented in state.

## 4. Change configuration and compare

Change `application_release` from `"v1"` to `"v2"`, then run:

```bash
terraform plan -out=release.tfplan
terraform show release.tfplan
```

Explain the proposed action and why the plan is a proposal rather than a guarantee of successful remote execution.

## 5. Adversarial experiments

- Add an unnecessary `depends_on` from the application marker to the monitoring marker. Inspect the graph and explain the additional ordering constraint.
- Remove the explicit dependency and use a real attribute reference. Explain why data flow is a stronger contract than an arbitrary ordering edge.
- Change `network_label` and explain which downstream values are affected.
- Deliberately introduce a reference cycle in a disposable copy. Capture the diagnostic, then restore the valid configuration.
- Explain what evidence you would collect if an apply failed after one provider operation succeeded.

## 6. Cleanup

```bash
terraform destroy
terraform state list
```

Verify that the local state no longer contains the fixture resources. Do not run this fixture against shared or production state.

## Safety

Keep `terraform.tfstate`, backups, `tfplan`, `release.tfplan`, `.terraform/` and any JSON state output out of version control. Plan and state artifacts can contain sensitive values even in a provider-free exercise.
