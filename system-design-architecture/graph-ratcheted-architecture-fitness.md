---
title: "Guard architectural boundaries with ratcheted graph checks, code invariants, and governance trades"
applies_when:
  - reviewing pull requests, architectural drift, or recurring code-review defects
  - adding new repository rules, CI gates, budgets, or architectural fitness functions
  - refactoring module boundaries, concurrency locks, task spawn boundaries, or hot loops
tags: [fitness-functions, code-graph, governance, invariants, ratchet]
status: settled
---

Turn architectural intent into executable, ratcheted checks so drift fails inside the edit loop instead of accumulating in prose.

- **Compute topology deterministically and ratchet legacy debt:** Verify layer directionality, cycles, secret environment access, production process spawns, and hot-loop hazards via AST/code-graph probes (`IMPORTS` and high-confidence non-heuristic `CALLS`, never unfiltered low-confidence name matches). On mature repositories with pre-existing debt, freeze known findings as a tolerated baseline (`[TOL]`) and fail CI only on `[NEW]` violations so the baseline shrinks monotonically without blocking routine delivery.
- **Tag enforcement mechanisms and phrase budgets as trades:** Label every durable architectural or repository rule with its enforcement mechanism — `[check]` (automated CI/lint) or `[review]` (human judgment) — and express recurring budgets (blocking CI checks, active rule docs, resource quotas) as trades where adding the N+1th item retires or automates an existing one.
- **Keep invariants in code and turn recurring remarks into rules with proof:** Treat comments as intent, not guarantees. Whenever a diff moves a task spawn boundary, lock scope, buffer acquisition, or deduplication path, re-derive the invariant from the code and verify the regression test fails when the invariant is mutated. When the same review finding recurs twice (`recurring >= 2`), convert it into a lint or fitness rule proven to fail on the offending code before fixing the code.
- **Cover infrastructure and deployment contracts explicitly:** Do not leave CI workflows, Dockerfiles, container units, or deployment manifests to prose-only review; validate their invariants alongside application code.

**Exception:** Early throwaway prototypes not yet merged into a long-lived branch; remove the prototype or promote its invariants to `[check]` tests before merge.
