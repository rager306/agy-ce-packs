---
extends: agy-harness-discipline
---

# agy-plugin-platform

Cross-platform invariants for Antigravity (`agy`) plugins, hooks, transcript parsers, and skills targeting Ubuntu CLI, Windows IDE/App, and WSL. Extends `agy-harness-discipline` (Compound Engineering `>= 3.42` loads the base pack automatically from the same source and ref).

## Rules

- `no-custom-agents-in-public-plugins.md` — Keep general-purpose plugins free of custom `agents/*.md` and cap `suggestedPrompts <= 3`.
- `zero-dep-esm-and-trusted-hook-loaders.md` — Write zero-dep Node ESM hooks loaded only from trusted roots with async bounded stdin.
- `explicit-pretooluse-decision-and-hook-schemas.md` — Emit explicit `PreToolUse` decisions, match flat vs. grouped hook schemas, and omit `metadata` from `injectSteps`.
- `antigravity-transcript-and-subagent-parsing.md` — Parse live `transcript.jsonl` args/FIFO steps and detect both `SYSTEM` and `SYSTEM_SDK` subagents.
- `calibrated-decision-model-gating.md` — Gate hooks with calibrated decision models only in gray zones under prefix-stable, fail-safe, non-secret contracts.
- `strict-yaml-skills-and-safe-workspace-writes.md` — Keep `SKILL.md` strict-YAML safe, scope Biome off Markdown, and enforce canonical realpath writes.
