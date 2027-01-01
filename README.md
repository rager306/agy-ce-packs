# agy-ce-packs

Reusable [Compound Engineering](https://everyinc.github.io/compound-engineering-plugin/guides/packs/) **Compound Packs** distilled from multi-repo agent harness audits, Rust workspace workflows, and cross-platform Antigravity (`agy`) plugin engineering.

Compound Packs carry declarative rules only (zero Turn-1 context overhead): `ce-plan`, `ce-brainstorm`, `ce-work`, `ce-debug`, `ce-code-review`, `ce-doc-review`, `ce-pov`, `ce-compound`, and `ce-dogfood` resolve declared packs and load only rules whose `applies_when` conditions match the active task. Runtime hooks, compressors, and slash commands stay in Antigravity plugins (`agy-workflow-hygiene`, `agy-universal-skills`, `agy-dream`, `agy-guardrails`).

## Included Packs

| Pack ID | Scope | Rules |
| --- | --- | --- |
| [`agy-harness-discipline`](./agy-harness-discipline/README.md) | Universal engineering, hexagonal/forward-seam boundaries, verification integrity & holdout tests, `codebase-memory-mcp` + `repowise` + Code Health routing, structured concurrency & overload control, FSM/Sans-I/O/consistency contracts, structured trace continuity, subagent/swarm/cache discipline, rejected-alternative ADRs, and longitudinal review artifacts | 12 |
| [`rust-workspace-harness`](./rust-workspace-harness/README.md) | Multi-crate Rust workspace iteration, `cargo deny`, crate/ban layer boundaries, Tokio non-blocking/`JoinSet`/`tracing::Span`, cancel-safe `select!`/drain contracts, panic-free production error paths, and minimal verification ladder | 7 |
| [`agy-plugin-platform`](./agy-plugin-platform/README.md) | Cross-platform Antigravity plugin, hook, transcript-parser, calibrated decision-gating, and strict-YAML skill invariants (`extends: agy-harness-discipline` on CE `>= 3.42`) | 6 |
| [`formal-spec`](./formal-spec/README.md) | Protocol-level concurrency specs, English-spec source of truth, TLA+ abstraction & `UNCHANGED`/`TypeOk` invariants, and headless TLC workflow | 5 |
| [`system-design-architecture`](./system-design-architecture/README.md) | Runtime-backed system design, data-driven generalization & safe externalization, V1 scope & `Buy/Cost/Evidence` gates, Q42/SLO hygiene, trust boundaries, durability & Two Ledgers, zero-downtime lifecycle, four-layer error/schema evolution, and graph-ratcheted architecture fitness | 4 |

## Install in Any Repository

Declare `uses:` in a root `compound.yaml` file (supported by Compound Engineering `>= 3.41.0` across Antigravity `agy`, `oh-my-pi`, Claude Code, and Codex), pinned to an immutable release tag or commit SHA:

### All five packs

```yaml
uses:
  - source: https://github.com/rager306/agy-ce-packs
    ref: v1.10.0
```

### Rust workspace subset

```yaml
uses:
  - source: https://github.com/rager306/agy-ce-packs
    ref: v1.10.0
    pack: [agy-harness-discipline, rust-workspace-harness, system-design-architecture]
```

### Rust concurrency / formal-spec pilot subset

```yaml
uses:
  - source: https://github.com/rager306/agy-ce-packs
    ref: v1.10.0
    pack: [agy-harness-discipline, rust-workspace-harness, system-design-architecture, formal-spec]
```

### Antigravity plugin repository subset

```yaml
uses:
  - source: https://github.com/rager306/agy-ce-packs
    ref: v1.10.0
    pack: agy-plugin-platform   # CE >= 3.42 brings agy-harness-discipline automatically via extends:
```

> Compatibility note: on Compound Engineering `< 3.42`, list `pack: [agy-harness-discipline, agy-plugin-platform]` explicitly; CE `>= 3.42` resolves both forms identically with zero warnings.

After updating `compound.yaml`, run `/ce-setup` (or its bundled `scripts/packs-resolve.py`) to verify each pack resolves at `v1.10.0` with zero errors or warnings.

> Note: Compound Engineering `>= 3.41.0` retired the legacy `packs:` key in `.compound-engineering/config.yaml` in favor of root `compound.yaml` (`uses:`). Remove any legacy `packs:` block from `.compound-engineering/config.yaml` when migrating.

## Pack Layout Contract

Every pack in this repository follows the [Compound Packs layout](https://everyinc.github.io/compound-engineering-plugin/guides/packs/):

- Pack directory names are ASCII kebab-case and become the cited pack ID (`(pack: <id>, <file>)`).
- Top-level `README.md` inside each pack is its description (never treated as a rule; optional frontmatter may carry only `extends: <pack-id>` per CE `>= 3.42`).
- Only top-level `.md` files carrying YAML frontmatter with `title` and `applies_when` are discovered as rules; subdirectories are storage only.
- No symlinks escaping the repository boundary.

## Verification

```bash
biome ci --error-on-warnings .
node --test tests/*.test.mjs
```

## License

[MIT](./LICENSE)
