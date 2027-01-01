# HCL parsing, decoding and evaluation lab

This lab uses Terraform's built-in `terraform_data` resource. No cloud subscription or external provider is required.

## Fixture

The directory contains a small module with typed inputs, locals, a template expression, a collection transformation and resource references. Start by recording:

```bash
terraform version
terraform init
terraform validate
terraform plan
```

## Experiments

1. **Syntax boundary:** remove a closing brace, run validation, record the diagnostic location, then restore it.
2. **Schema boundary:** add an unsupported argument to `terraform_data`. Explain why valid HCL can still be invalid Terraform configuration.
3. **Type boundary:** pass an incompatible value to a typed variable. Compare the diagnostic with the syntax failure.
4. **Expression evaluation:** change the release and environment inputs. Trace each local value to the final resource input.
5. **Dependency inference:** reference one resource's output from another and inspect `terraform graph`.
6. **Unknown values:** add a second resource whose input depends on the first resource's computed output. Explain what is known during plan and what is deferred.
7. **Identity constraint:** experiment with a `for_each` key derived from a computed resource value. Capture the planning diagnostic and explain why Terraform needs instance keys early.
8. **Error handling:** add a narrowly scoped `try` around an optional object attribute, then compare it with using `try` to hide a required attribute typo. Explain why the latter is dangerous.

## Evidence record

For each experiment save:
- Terraform version and platform;
- exact minimal configuration diff;
- command and exit status;
- relevant diagnostic or plan excerpt with secrets removed;
- the stage you believe produced the result;
- one alternative explanation you ruled out.

Do not publish state, saved plans or credential-bearing output.

## Adversarial review

Review a proposed module that accepts `any`, suppresses all attribute errors with `try`, and uses computed IDs as `for_each` keys. Identify contract, determinism and failure-diagnosis defects. Replace it with a typed input object and stable caller-supplied keys.

## Performance discipline

This is a correctness lab, not a performance benchmark. If you choose to compare alternative expressions, define a baseline and candidate, pin Terraform and provider versions, hold machine and configuration constant, repeat measurements, and report raw observations. Do not infer performance from one run.
