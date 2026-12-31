# Terraform Mastery: Frozen Course Scope

## Mission

Progress from Terraform foundations to expert-level Terraform architecture, engineering, auditing, performance optimisation, provider development and Terraform Core contribution.

The course is designed around demonstrated capability: understanding mechanisms, implementing systems, diagnosing failures, benchmarking performance, reviewing architecture and defending engineering decisions.

## Scope governance

This is the approved and frozen scope. Do not add, remove, reorder or replace levels, modules, expert perspectives or capstone requirements without explicit learner approval. Improve lesson quality, examples, exercises and implementation depth within this scope.

Lessons are delivered progressively in sequence. A topic is not considered complete merely because it appears in the curriculum manifest; it must have substantive teaching content and the relevant practical work.

## Expert review perspectives

Every relevant design and implementation is examined through these twelve perspectives:

1. Principal Terraform Architect
2. Terraform Core Engineer
3. Terraform Performance Optimization Engineer
4. Multi-Cloud Infrastructure Architect
5. Infrastructure Security Architect
6. Terraform Code Quality Auditor
7. DevOps and Platform Engineering Architect
8. Terraform Module Design Specialist
9. Infrastructure Cost Optimization Specialist
10. Site Reliability Engineer
11. Terraform Testing and Validation Specialist
12. Adversarial Terraform Reviewer

## Level 1: Terraform Foundations

- Infrastructure as Code: imperative vs declarative, IaC principles, Terraform architecture
- Terraform architecture: CLI, Core, Providers, Plugins, Cloud APIs
- HCL fundamentals: blocks, arguments, attributes, expressions, comments
- Variables: input variables, types, defaults, validation
- Locals and outputs: expressions, reuse, output contracts
- Resources: resource lifecycle, arguments, attributes
- Data sources: lookup, dependencies, remote information
- Providers: configuration, versions, aliases
- Terraform CLI: init, validate, fmt, plan, apply, destroy
- State fundamentals: state files, resource addresses, state mapping
- Dependency management: implicit and explicit dependencies
- Version management: required versions, provider constraints, lock files

## Level 2: Advanced Terraform Language & Resource Management

- Advanced types: objects, tuples, maps, sets, lists
- Collection functions: for expressions, flatten, merge, zipmap, lookup
- Meta-arguments: count, for_each, depends_on, provider
- Dynamic blocks and dynamic configuration generation
- Lifecycle management: create_before_destroy, prevent_destroy, ignore_changes
- Null and unknown values: evaluation behaviour and planning
- Sensitive data: sensitive, ephemeral, write-only arguments where supported
- Validation: preconditions, postconditions, variable validation
- Resource migration: import, moved blocks, state mv
- Terraform functions: string, numeric, collection, filesystem, encoding
- Templates: templatefile and structured configuration
- Advanced expressions: conditional expressions, optional object attributes, type conversions

## Level 3: Terraform Core Internals

- Terraform execution lifecycle: configuration loading to apply
- HCL evaluation: parsing, decoding, expression evaluation
- Dependency graph: graph construction, vertices, edges
- Graph traversal: walkers, parallel execution, dependencies
- Planning engine: proposed changes, diff calculation
- Apply engine: execution ordering and resource operations
- Provider architecture: plugin protocol, RPC, schemas
- State internals: state serialization, lineage, serial
- Refresh mechanism: remote objects vs state
- Unknown values: plan-time unknowns and deferred evaluation
- Resource addressing: module paths, indexes, instances
- Terraform source code: Go codebase navigation and debugging

## Level 4: Enterprise Terraform Architecture

- Repository architecture: monorepo vs multirepo
- Root module design: responsibility and ownership boundaries
- Module architecture: reusable modules and composition
- State architecture: state decomposition and boundaries
- Backend architecture: remote state, locking, access control
- Environment isolation: dev, UAT, staging, production
- Multi-subscription design: Azure subscription isolation
- Multi-cloud architecture: Azure, AWS, GCP
- Provider aliases: multiple subscriptions, regions and accounts
- Module versioning: semantic versioning and compatibility
- CI/CD architecture: plan, approval, apply and promotion
- Platform engineering: self-service infrastructure provisioning

## Level 5: Terraform Design Patterns

- Composition over inheritance
- Stable resource identity
- Module interface design
- Layered infrastructure architecture
- Environment isolation patterns
- Shared infrastructure patterns
- Infrastructure factory patterns
- Immutable infrastructure
- Policy as Code
- Module contract design
- Cross-module communication
- Infrastructure migration patterns
- Multi-region deployment patterns
- Disaster recovery architecture
- Versioned infrastructure contracts

## Level 6: Terraform Anti-Patterns & Adversarial Engineering

- Giant Terraform state: blast radius, contention and operational coupling
- Excessive depends_on: unnecessary graph serialization
- count-based identity: index shifting and resource replacement
- Overengineered modules: abstraction without real reuse
- Excessive data sources: API latency and unpredictable plans
- Cross-state coupling: hidden dependencies and deployment ordering
- Provisioner misuse: non-declarative configuration and failure recovery
- Hardcoded secrets: credential exposure
- Unsafe lifecycle rules: accidental destruction or drift
- Unmanaged upgrades: provider compatibility and state migration
- Excessive module nesting: debugging and maintenance complexity
- Shared production state: ownership and release coupling

## Level 7: Production Excellence

### Performance engineering
- Slow terraform init, plan, refresh and apply diagnosis
- Provider startup, API latency, throttling, retries and dependency graph bottlenecks
- State size, backend performance, parallelism and CI/CD overhead
- Controlled performance benchmarking and before/after evidence

### Security engineering
- Managed identity, workload identity and OIDC
- Secret management: Azure Key Vault and Akeyless integration
- RBAC, least privilege, state protection and provider supply-chain security

### Reliability engineering
- Drift detection, state locking and recovery
- Failed apply recovery and partial deployments
- Safe production change management
- Disaster recovery, rollback limitations and forward recovery

### Cost engineering
- Infrastructure cost estimation and resource sizing
- Cost-aware module design and cloud cost governance
- FinOps integration and cost impact of architectural decisions

### Testing and governance
- terraform validate, TFLint, Checkov and Trivy
- Terratest and native Terraform tests
- Policy as Code and automated infrastructure testing
- CI/CD quality gates

## Level 8: Expert Engineering & Terraform Core Contribution

- Go fundamentals: syntax, interfaces, structs and concurrency
- Terraform source code: repository structure and architecture
- Core debugging: execution tracing and debugging
- Graph engine: graph internals and traversal
- Provider development: schemas and resource implementation
- Plugin protocol: RPC and plugin lifecycle
- Provider testing: unit, integration and acceptance tests
- Performance profiling: CPU, memory and execution profiling
- Terraform bugs: reproduction, root cause and fixes
- Open source: issues, PRs, reviews and contribution workflow
- Core engineering: investigating and contributing to Terraform Core
- Advanced research: capabilities, trade-offs and implementation

## Master Capstone: Enterprise Terraform Platform

Build a multi-environment Azure infrastructure platform used by multiple application teams. The platform includes multiple subscriptions; Azure Container Apps; Azure Container Registry; Key Vault and managed identities; Application Gateway; shared and application-specific modules; independent Terraform states; remote state and locking; GitHub Actions CI/CD; OIDC authentication; module versioning; automated drift detection; policy enforcement; cost governance; security controls; production approval workflows; recovery and disaster-recovery procedures; and performance benchmarking.

Required deliverables:

1. Complete Terraform repository
2. Enterprise architecture documentation
3. Reusable module library
4. CI/CD implementation
5. Security and governance controls
6. Performance benchmark report
7. Failure and recovery runbooks
8. Architecture decision records
9. Terraform Core/provider engineering investigation
10. Production-readiness documentation

## Required lesson structure

Every lesson must cover, as relevant:

1. Why: the problem the concept solves
2. First principles: underlying mental model and mechanism
3. How: syntax and implementation
4. Internals: Terraform Core and provider behaviour
5. Production: real-world enterprise implementation
6. Trade-offs: alternatives and architectural decisions
7. Failure modes: what breaks and why
8. Security and performance implications
9. Hands-on implementation, debugging or benchmarking
10. Engineering judgement: when to use it and when not to

Performance claims require measured baselines and controlled, comparable experiments. Never invent speedups. Distinguish Terraform language/Core/provider/Cloud API/CI overhead from deployed infrastructure runtime performance.

## Completion standard

Curriculum registration is not course completion. Completion requires substantive lessons and practicals across all eight levels, the Master Capstone deliverables, and evidence-backed validation. Core expertise and open-source contribution require actual source-code investigation, debugging and meaningful engineering work, not merely reading material.
