---
title: "Protect verification integrity, holdout assertions, and domain semantic tests before UI"
applies_when:
  - writing, fixing, or reviewing tests, verification suites, or bug-fix pull requests
  - planning test coverage for domain workflows, temporal rules, or UI features
  - handing off a completed change for independent code review or release verification
tags: [testing, verification, holdout, domain-semantics]
status: settled
---

Guard against verification-stopping shortcuts where tests pass syntactically while domain invariants break silently.

- **Reject pseudo-tests and assertion weakening:** Prefer behavioral assertions over `read_text()`, regex, or markup-only checks that test implementation text instead of runtime outcomes. Never weaken, skip, or silently relax existing contract or holdout assertions to make a failing fix turn green; if a contract legitimately changed, update the specification/ADR first and document the reason explicitly.
- **Verify domain semantics, situations, and temporal rules before UI:** Exercise core domain invariants, boundary situations, and time-dependent or state-transition scenarios at the domain/service boundary before investing in UI-layer tests.
- **Keep verification caller-owned and review unanchored:** Before invoking an independent reviewer, reconstruct the complete candidate surface (`git status -uall` including untracked files plus exact command exit receipts) and let the reviewer judge the diff against specifications and invariants rather than trusting an author's summary.

**Exception:** Static schema or manifest contract tests whose explicit subject is declarative configuration text (such as YAML frontmatter or JSON manifests).
