---
title: "Require every TLA+ action branch to prime or list every variable in UNCHANGED and enforce TypeOk"
applies_when:
  - creating, editing, or reviewing any `.tla` specification file or `.cfg` model config
  - adding a new `VARIABLE` or splitting an action in an existing TLA+ model
tags: [tla, invariants, review, formal-spec]
status: settled
---

Reject or flag any `.tla` diff that leaves state variables unconstrained or omits structural type checking:

- Every declared `VARIABLE` must appear in `Init`, in the `vars` tuple, in `TypeOk`, and in **every** action — either primed (`x' = ...`) or explicitly listed in `UNCHANGED <<...>>`.
- Inspect every nested `IF/THEN/ELSE`, `CASE`, and disjunctive branch (`\/`) inside actions; a missing `UNCHANGED` on even one branch causes TLC to reject an underspecified successor state (or, if loosely bounded, explore bogus transitions).
- Define a `TypeOk` invariant constraining every variable's domain and wire `INVARIANT TypeOk` into the `.cfg` file before checking higher-level safety or liveness properties.

**Exception:** Temporary parser-only drafts explicitly marked work-in-progress that are not yet being model-checked or merged.
