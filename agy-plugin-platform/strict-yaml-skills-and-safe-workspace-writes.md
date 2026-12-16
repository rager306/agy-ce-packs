---
title: "Keep SKILL.md frontmatter strict-YAML safe, scope formatters off Markdown, and validate canonical paths on workspace writes"
applies_when:
  - authoring or editing SKILL.md frontmatter, biome.json, or plugin documentation
  - implementing plugin scripts that write, restore, or mutate workspace files
  - adding leak-check suppressions or lockfile/cooldown logic to plugin scripts
tags: [antigravity, skills, yaml, security, biome]
status: settled
---

Protect skill discovery, cross-platform parsing, and workspace integrity against parser strictness and filesystem edge cases.

- Keep `SKILL.md` frontmatter strict-YAML 1.2 safe: never leave unquoted `: `, trailing `:`, or ` #` in plain single-line scalars (quote them or use `>-`), trim whitespace before stripping surrounding quotes so CRLF files parse identically to LF, and scope `biome.json` `files.includes` strictly to JS/MJS/JSON so formatters never alter Markdown frontmatter.
- Any plugin script that writes or restores workspace files must resolve canonical `realpathSync` targets, reject symlinks along target paths, compare protected boundaries case-insensitively on Windows, and keep active PID lockfiles separate from completion-timestamp cooldown stamps.
- Restrict `// leak-check-ignore` strictly to single-line synthetic test fixtures containing fake placeholders — never runtime code, docs, or configs — and never symlink plugins across OS boundaries (`/mnt/c/`).

**Exception:** None.
