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

- Never add an `agents/` directory or custom `agents/*.md` files to general-purpose public plugins (custom agents incur a 4x quota multiplier on `agy >= 1.5.17`). Place standing rules in `rules/AGENTS.md` and workflows in `skills/*/SKILL.md`, invoking built-in `self` or `research` subagents when delegating.
- Document an inline or CLI fallback in every skill that invokes `invoke_subagent`, because standalone Antigravity IDE does not expose `invoke_subagent`.
- Keep `suggestedPrompts` in `plugin.json` at `<= 3` items (`agy plugin validate --strict` warns above 3), document `agy plugin validate <dir>` with `--strict` placed after the path for `1.3.x` compatibility, and keep host-local rules outside plugin install directories (`~/.gemini/config/rules/`).

**Exception:** None for general-purpose public plugins.
