---
title: "Run targeted package checks during iteration and defer full-workspace gates and mutating formatters to milestone boundaries"
applies_when:
  - planning or implementing multi-file changes across a workspace or monorepo
  - designing build scripts, Justfiles, or verification checklists for iterative development
  - resolving multiple compiler, linter, typecheck, or test failures reported by a build gate
tags: [verification, ci, testing, efficiency]
status: settled
---

Structure verification plans and build recipes as a two-stage loop so feedback stays fast without weakening release quality.

- Keep fast package- or crate-scoped checks (targeted unit tests, focused typecheck/lint, and read-only format checks such as `--check`) as the default inner verification loop.
- Run mutating formatters and full-workspace CI gates (such as `just gate` or full monorepo test suites) once at commit, PR, or milestone boundaries rather than before review-fix rounds that will edit the same files again.
- Fix all reported compiler, lint, and test diagnostics in a single pass before re-running the gate. Never omit required verification as a shortcut, and avoid redundant re-runs of an unchanged passing gate.

**Exception:** Small single-package repositories where the complete test and lint gate finishes in under two seconds.
