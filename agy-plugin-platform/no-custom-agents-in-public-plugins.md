---
title: "Never ship custom agent definitions in general-purpose Antigravity plugins"
applies_when:
  - creating or reviewing an Antigravity plugin repository, plugin.json manifest, or skill bundle
  - adding subagent delegation or multi-perspective review workflows to an Antigravity skill
  - auditing an Antigravity plugin for quota impact, validation warnings, or IDE portability
tags: [antigravity, plugins, quota, subagents]
status: settled
---

Keep general-purpose Antigravity plugins at the standard `1x` quota tier and clean under strict validation.

- Never add an `agents/` directory or custom `agents/*.md` files to general-purpose public plugins (custom agents incurred a `4x` quota multiplier on `agy 1.5.17–1.5.31` before `1.5.32` restored `1x` parity `#1890`, and frontmatter `model:` still silently overrides `invoke_subagent(Model=...)` on `>= 1.5.32` `#2716`). Place standing rules in `rules/AGENTS.md` and workflows in `skills/*/SKILL.md`, invoking built-in `self` or `research` subagents when delegating.
- Account for `agy >= 1.6.0–1.6.7` runtime semantics: subagents and `run_workflow` run non-interactively (omit `ask_question`/`update_steps` inside subagent briefs), local `invoke_subagent` max nesting depth is `5` (`1.6.4`), native `/swarm` workers skip installed plugin `hooks.json` and `rules/` (`#2739`), `App v2.43` Workspace Trust / `CLI >= 1.6.2` pause new or changed plugin hooks for manual `y`/`Y` review, `core.fsmonitor=true` can break `agy plugin install` (`#2973`), and `agy >= 1.6.4` evicts skills/workflows/subagents BEFORE MCP tools under the Turn-1 budget (use `disable-model-invocation: true` on manual slash commands — verified on `agy 1.6.7` to hide from `Available skills` while preserving `/<name>`, unlike `disable-slash-command: true`).
- Document an inline or CLI fallback in every skill that invokes `invoke_subagent`, because standalone Antigravity IDE does not expose `invoke_subagent`.
- Keep `suggestedPrompts` in `plugin.json` at `<= 3` items (`agy plugin validate --strict` warns above 3), document `agy plugin validate <dir>` with `--strict` placed after the path for `1.3.x` compatibility, and keep host-local rules outside plugin install directories (`~/.gemini/config/rules/`).

**Exception:** None for general-purpose public plugins.
