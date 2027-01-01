# Dependency graph construction lab

## Goal

Inspect a small operation graph, distinguish real data dependencies from unnecessary ordering constraints, and explain why graph concurrency is not a performance guarantee.

## Requirements

- Terraform 1.8 or later
- No cloud credentials or third-party provider
- Graphviz optional for rendering DOT output

## Fixture

Run from this directory:

```bash
terraform init
terraform validate
terraform plan -out=tfplan
terraform graph > graph.dot
```

Render only if Graphviz is installed:

```bash
dot -Tsvg graph.dot > graph.svg
```

The fixture contains a network marker, an application marker that consumes the network output, and an independent monitoring marker.

## Experiments

1. Identify the vertices and dependency edges relevant to the three resources. Record any internal vertices in the DOT output rather than assuming each node maps directly to one HCL block.
2. Add an explicit dependency from application to monitoring. Regenerate the graph and describe the extra constraint.
3. Remove that false dependency. Keep the network output reference and explain why it already encodes the required relationship.
4. In a disposable copy, create a cycle by making the network input depend on an application output while application still depends on network. Capture the diagnostic, then restore the fixture.
5. Change an input and compare plans. Distinguish a changed value from a changed dependency topology.
6. Explain why increasing `-parallelism` does not make a single provider operation faster and may worsen throttling.

## Evidence record

Record Terraform version, provider set, command, fixture revision, graph output hash, state conditions and observations. Do not claim that one run proves a performance improvement. A benchmark requires repeated controlled runs and comparable workload conditions.

## Cleanup and safety

This provider-free fixture is local, but state and saved plan files still require protection. Do not commit `terraform.tfstate`, backups, `tfplan`, `.terraform/` or unsanitised graph output. Run `terraform destroy` only against this disposable fixture.
