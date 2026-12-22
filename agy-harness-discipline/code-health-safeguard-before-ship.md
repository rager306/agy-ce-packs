---
title: "Run Code Health safeguards at commit and PR boundaries before review on substantive code changes"
applies_when:
  - finishing implementation of substantive source code changes before code review or commit
  - preparing a branch or pull request for code review or merge
  - refactoring a complex or low-maintainability source file
tags: [code-health, codescene, verification, refactoring, quality-gate]
status: working-rule
---

Use CodeScene Code Health as a deterministic boundary gate before code review and commit rather than polling it on every intermediate edit.

- **Pre-review and pre-commit boundary:** When a CodeHealth MCP server (`codescene`) is available and the diff modifies substantive supported source code, run `pre_commit_code_health_safeguard` for local/staged changes or `analyze_change_set` against the base branch before launching LLM code review or committing.
- **Resolve degradations with targeted reviews:** If either gate reports a `degraded` verdict or failing quality gate, run `code_health_review` on each flagged file and refactor the structural smells in small behavior-preserving steps before committing; if a degradation is intentionally deferred, record the rationale explicitly rather than silently shipping it.
- **Measure refactoring baselines:** When the task itself is refactoring an unhealthy or hotspot file, capture `code_health_score` and `code_health_review` before editing and re-verify after each meaningful structural step.
- **Deterministic CLI safeguard:** In repositories using the standalone `cs` CLI in git hooks or CI, pass `--git-hook` or `--error-on-warnings` (bare `cs delta --staged` exits `0` unconditionally) and set `CS_DISABLE_VERSION_CHECK=1` so update banners do not corrupt machine-readable output.
- **Respect the two-stage loop (no per-edit polling):** Never poll `codescene` (`code_health_score`, `code_health_review`, or `pre_commit_code_health_safeguard`) after every intermediate `edit_file` during active drafting or read-only audits; use fast local stored-index triage (`repowise get_health` / `repowise report`) during exploration and keep the inner loop on fast scoped tests and linters.

**Exception:** Pure documentation, Markdown, YAML, JSON, lockfile, or mechanical formatting diffs, trivial edits under ~30 substantive source lines with no new control-flow complexity, and environments where neither the `codescene` MCP server nor the `cs` CLI is installed.
