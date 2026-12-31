---
title: "Prefer data-driven generic engines and validated catalogs over bespoke per-variant code"
applies_when:
  - planning or implementing a new source adapter, parser, handler, workflow profile, policy, or tenant variant
  - reviewing code that adds parallel modules, repeated branching, local config constants, or dynamic database/file settings
  - refactoring duplicated business rules, domain lexicons, or host-specific logic out of core modules
tags: [system-design, data-driven, parameterization, generalization, config]
status: settled
---

Separate stable mechanics (generic engine, type invariants, and Layer-0 security bounds) from fast-changing variations (profiles, templates, dictionaries, thresholds, and routing tables) so new variants land as validated data instead of duplicated code.

- **Apply the Rule of 3 / Variation-Rate Gate before writing bespoke variants:** When `>= 2` active sources, tenants, channels, or workflows share the same lifecycle (or `>= 3` copy-pasted branches/clones appear), build one parameterized generic engine and express differences in a schema-validated declarative profile, catalog, or template rather than cloning handlers. Conversely, do not invent a generic plugin engine or untyped YAML scripting language ("Inner-Platform Effect") for a single stable implementation with low change rate.
- **Never bypass an existing config hub, dictionary, or registry:** Before adding local constants, raw `env` reads, or inline default constructors, check whether the repository already exposes a central config or catalog layer; route new knobs through that single source of truth so operator tuning never splits into dead vs. live defaults.
- **Keep reusable cores free of tenant, project, host, and locale specifics:** Pass domain lexicons, brand/project IDs, endpoints, and host paths across explicit boundaries or reference catalogs so shared engines remain reusable and clean-room safe.
- **Enforce safe-externalization invariants when moving rules to config or storage:** Validate schemas, numeric bounds, SSRF/host allowlists, and SQL/shell identifier slugs fail-closed on both write and read; publish compiled snapshots atomically and borrow one snapshot per run (zero hot-loop cloning or cyclic lazy-init `OnceLock` dependencies); upgrade untouched default seeds safely and keep every config/catalog/audit table in migration and rollback paths; and keep numeric scales and canonical keys unified across code, catalogs, and queries.

**Exception:** Single-variant prototypes, protocol/cryptographic constants, compiler-checked state types, and documented fail-loud DoS guardrails stay in code until a real variation axis or change-rate bottleneck is evidenced.
