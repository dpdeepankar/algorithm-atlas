# Terraform Core source navigation and debugging lab

## Objective

Trace one Terraform behaviour through a pinned Go source checkout, produce a reproducible test hypothesis, and practise evidence-led debugging. This lab does not modify upstream source or claim an upstream contribution.

## Prerequisites

- Go toolchain compatible with the checked-out Terraform revision.
- Git, grep or ripgrep, and optionally Delve.
- Terraform source checkout.
- A disposable local Terraform configuration; no cloud credentials required.

## Part A: pin and inventory

1. Check out Terraform v1.17.3 or another explicitly recorded release tag.
2. Record `git rev-parse HEAD`, `go version`, OS and architecture.
3. Run `go list ./...` and identify command, terraform, provider-plugin and backend-related package directories from the actual checkout.
4. Run one focused package test and preserve its exit code and output.

Do not silently switch to main halfway through the exercise. If you compare another revision, record it as a separate experiment.

## Part B: trace a command

1. Choose `terraform plan`.
2. Find the command construction and command implementation in the pinned revision.
3. Follow verified calls into configuration loading, planning and graph execution.
4. Identify where provider protocol operations are initiated.
5. Draw a small call-flow diagram with file and symbol references from your checkout.

If an interface hides the concrete implementation, follow the runtime wiring or test fixture. Do not guess based on a similarly named function.

## Part C: reproduce a boundary failure

Create a minimal local fixture or use an existing focused test to investigate one of:
- invalid configuration decoding,
- unknown value propagation,
- provider Read diagnostic,
- provider plan response,
- apply cancellation or timeout.

Write expected and actual behaviour before changing code. Identify whether the first incorrect observation originates in Core, provider response handling or a remote-system assumption. Use synthetic values and redact logs.

## Part D: regression test design

1. Find the narrowest existing test for the chosen boundary.
2. Explain its preconditions and invariant.
3. Propose a test that would fail on the suspected defect.
4. Run the test before any hypothetical fix.
5. Describe the minimal code change and rerun the test plus its package suite.

Do not alter upstream source in this lab unless you have a separate fork and reviewable branch. A proposed patch is not a contribution.

## Part E: Go debugging and profiles

Use focused test execution first:

```bash
go test ./internal/terraform -run TestName -count=1 -v
```

Replace the package and test name with verified values from your checkout. If suitable, use Delve to inspect a concrete call path. For profiling, select a repeatable local test and capture CPU/heap profiles. Explain what the profile measures and what it omits.

For any before/after claim, keep source, Go version, machine allocation, fixtures and commands comparable. Repeat measurements and report baseline and candidate distributions. If no candidate fix exists, report a baseline only and make no improvement claim.

## Deliverables

- Revision and toolchain record.
- Verified command call-flow diagram.
- Minimal reproduction or existing test reference.
- Expected/actual behaviour statement.
- Regression test proposal and focused test output.
- Redacted debugging evidence.
- Optional profile with workload and measurement limitations.
- Adversarial review answering the lesson checklist.

## Safety and scope

Do not upload state, plan files, credentials, provider traces containing secrets or raw environment dumps. Do not file an upstream issue or PR based only on an unverified hypothesis. This lab validates source-navigation and debugging method; it does not certify an upstream fix or a performance improvement.
