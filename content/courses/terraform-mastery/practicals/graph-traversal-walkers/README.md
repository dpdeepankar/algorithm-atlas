# Graph traversal and parallel execution lab

## Goal

Observe how dependency shape constrains ready work, then design a controlled experiment for Terraform's parallelism setting without claiming unmeasured performance gains.

## Requirements

- Terraform 1.8 or later
- No cloud credentials or third-party providers
- Graphviz optional
- Run only in this disposable directory

## Fixture

Create a small `terraform_data` graph with:
- one bootstrap resource,
- three independent branch resources that reference bootstrap output,
- one join resource that consumes outputs from all three branches.

Keep the resource names stable. Use `terraform graph` to inspect topology and `terraform plan` to inspect proposed changes.

## Experiments

1. Draw the graph and mark the initial ready set.
2. Add an unnecessary `depends_on` edge between two independent branches. Explain how it changes legal overlap.
3. Remove the false edge and verify the data references still preserve required ordering.
4. Create a pure chain of at least five resources. Explain why a larger parallelism ceiling cannot create additional ready vertices.
5. Create a wide graph with independent branches. Record the graph width and distinguish it from measured concurrency.
6. Capture `terraform version`, provider lock-file digest, fixture commit, runner details and state conditions.

## Optional controlled timing experiment

The `terraform_data` provider-free fixture is not a meaningful proxy for real cloud API latency. Do not use it to claim that a parallelism value improves production provisioning time.

For a legitimate performance study, use an isolated test account and a provider workload that can be safely repeated. Establish a baseline, keep provider version, state, resource types, region, quotas and runner fixed, vary only parallelism, repeat each condition, and report median plus spread. Capture throttling, retries and failures. Stop if the service approaches quota or creates unsafe side effects.

## Evidence checklist

- [ ] Terraform version and provider lock digest
- [ ] Fixture revision and graph output
- [ ] Graph width and longest dependency chain
- [ ] Parallelism setting
- [ ] Runner CPU/memory and environment
- [ ] Start/end timestamps and repeated-run results
- [ ] Provider/API throttling and retry observations
- [ ] Explanation of confounding variables
- [ ] No unsupported performance claim

## Adversarial review

A teammate says: "The graph has 30 vertices, therefore parallelism 30 is optimal." Respond with graph width, critical path, provider concurrency safety, quota and benchmark evidence requirements.

## Cleanup

This lab is local and provider-free. Do not commit state, saved plans, `.terraform/` or raw sensitive diagnostics.