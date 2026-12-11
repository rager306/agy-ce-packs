# agy-ce-packs

Reusable [Compound Engineering](https://everyinc.github.io/compound-engineering-plugin/guides/packs/) **Compound Packs** distilled from multi-repo agent harness audits, Rust workspace workflows, and cross-platform Antigravity (`agy`) plugin engineering.

Compound Packs carry declarative rules only (zero Turn-1 context overhead): `ce-plan`, `ce-brainstorm`, `ce-work`, `ce-debug`, `ce-code-review`, `ce-doc-review`, `ce-compound`, and `ce-dogfood` resolve declared packs and load only rules whose `applies_when` conditions match the active task. Runtime hooks, compressors, and slash commands stay in Antigravity plugins (`agy-workflow-hygiene`, `agy-universal-skills`, `agy-dream`, `agy-guardrails`).

## Included Packs

| Pack ID | Scope | Rules |
| --- | --- | --- |
| [`agy-harness-discipline`](./agy-harness-discipline/README.md) | Universal engineering, verification, search/output hygiene, subagent/cache discipline, and longitudinal review artifacts | 5 |
| [`rust-workspace-harness`](./rust-workspace-harness/README.md) | Multi-crate Rust workspace iteration, `cargo deny`, panic-free production error paths, and minimal verification ladder | 4 |
| [`agy-plugin-platform`](./agy-plugin-platform/README.md) | Cross-platform Antigravity plugin, hook, transcript-parser, and strict-YAML skill invariants | 5 |
| [`formal-spec`](./formal-spec/README.md) | Protocol-level concurrency specs, English-spec source of truth, TLA+ abstraction & `UNCHANGED`/`TypeOk` invariants, and headless TLC workflow | 5 |

## Install in Any Repository

Add a `packs:` entry to `.compound-engineering/config.yaml` (team-shared) or `.compound-engineering/config.local.yaml` (personal additive override), pinned to an immutable release tag or commit SHA:

### All four packs

```yaml
packs:
  - source: https://github.com/rager306/agy-ce-packs
    ref: v1.1.0
```

### Rust workspace subset

```yaml
packs:
  - source: https://github.com/rager306/agy-ce-packs
    ref: v1.1.0
    pack: [agy-harness-discipline, rust-workspace-harness]
```

### Rust concurrency / formal-spec pilot subset

```yaml
packs:
  - source: https://github.com/rager306/agy-ce-packs
    ref: v1.1.0
    pack: [agy-harness-discipline, rust-workspace-harness, formal-spec]
```

### Antigravity plugin repository subset

```yaml
packs:
  - source: https://github.com/rager306/agy-ce-packs
    ref: v1.1.0
    pack: [agy-harness-discipline, agy-plugin-platform]
```

After updating `.compound-engineering/config.yaml`, run `/ce-setup` (or its bundled `scripts/check-health`) to verify each pack appears as `pack <id> (v1.1.0)` with zero errors or warnings.

## Pack Layout Contract

Every pack in this repository follows the [Compound Packs layout](https://everyinc.github.io/compound-engineering-plugin/guides/packs/):

- Pack directory names are ASCII kebab-case and become the cited pack ID (`(pack: <id>, <file>)`).
- Top-level `README.md` inside each pack is its description (no frontmatter, never treated as a rule).
- Only top-level `.md` files carrying YAML frontmatter with `title` and `applies_when` are discovered as rules; subdirectories are storage only.
- No symlinks escaping the repository boundary.

## Verification

```bash
biome ci --error-on-warnings .
node --test tests/*.test.mjs
```

## License

[MIT](./LICENSE)
