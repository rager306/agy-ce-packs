---
title: "Use structural code search before blind text grep and bound diagnostic command and tool outputs"
applies_when:
  - writing CLI tools, wrapper scripts, hooks, or test harnesses that emit logs, diffs, or JSON payloads
  - designing repository search workflows, MCP tool responses, or CI summary scripts
  - authoring verification commands or debugging recipes for large codebases
tags: [search, code-graph, cli-output, token-efficiency]
status: settled
---

Keep repository tooling and diagnostic scripts structural and bounded so oversized logs do not overflow context or force disk spills.

- Route each analysis signal to its primary engine instead of blind grep or duplicate scans:
  - **`codebase-memory-mcp` (structural AST, call, and dataflow graph):** use symbol outlines, definitions, call paths (`trace_path`), and Cypher queries for code navigation.
  - **`repowise` (git history, risk, hygiene, multi-repo contracts, and runtime evidence):** use `get_risk`, `get_dead_code`, `doc-drift --check`, `workspace check`/`impacted-tests`, fast local `get_health` triage, and `evidence` when indexed. Always exclude `.repowise/` in `.git/info/exclude` and initialize with `--no-prose --no-editor-setup --no-distill-hook` (never bare `repowise init --yes`, which injects conflicting editor/distill hooks).
  - Reserve plain text search (`rg`, `grep`) for configuration files, YAML, docs, and literal strings.
- Bound diagnostic, search, and test wrapper stdout by default (`--max-count`, `--limit`, `--stat`, quiet test/pull flags, or structured summaries) instead of dumping raw progress bars or multi-kilobyte passing JSON rows.
- Redirect noisy third-party tool runs (indexers, CI watchers, verbose linters) to scratch or log files and print compact summaries showing status, counts, and non-passing findings only.

**Exception:** Explicitly capturing a complete unfiltered report or fixture into a file requested by the user or an external consumer.
