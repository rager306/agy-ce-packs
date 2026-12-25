---
title: "Anchor designs to verified runtime surfaces, V1 scope gates, Q42 scenarios, and Buy/Cost/Evidence"
applies_when:
  - brainstorming, scoping, or drafting a system design, architecture plan, or subsystem split
  - reviewing design docs, RFCs, or architecture diagrams before implementation
  - defining SLO targets, service boundaries, or new abstraction layers for a repository
tags: [system-design, architecture, scope, slo, diagrams]
status: settled
---

Ground every architectural proposal in live code and explicit tradeoffs rather than speculative boxes, PRD copy, or fabricated targets.

- **Verify runtime truth before naming subsystems (PRD Demotion Rule):** Inspect live routes, entrypoints, schemas, and tool registries first; enforce the authority order `(1) architecture and overview design > (2) verified code/runtime truth > (3) PRD or UI prototype`. Classify every reused capability as `direct`, `extension`, or `net-new` anchored to an existing symbol or route, and keep business control planes upstream of runtime access gateways via selective projection instead of 1:1 endpoint wrapping.
- **Apply the V1 Complexity Control Split Test and Buy / Cost / Evidence:** Before splitting one concept into multiple layers or objects (such as `Registry + Spec` or `Contract + Manifest`), ask whether the split delivers a capability required now or only speculative future cleanliness; collapse speculative splits into one V1 object and record the concrete trigger for a future split. Justify every non-trivial architectural pattern with explicit **Buy** (failure mode or measured bottleneck removed), **Cost** (complexity, latency, operational or token overhead), and **Evidence** (code, trace, or benchmark).
- **Frame quality goals as Q42 scenarios and separate SLO columns:** Express non-functional goals as concrete `Context -> Stimulus -> Metric` scenarios rather than vague adjectives. Keep **Measured** baselines, **Proposed** targets, and **Approved** SLOs in separate columns and never present a current measurement or documentation example as an approved SLO.
- **Keep diagrams pure and perspective-clean:** Separate business, functional, system, technical, core-flow, and deployment views. Forbid naked cross-boundary edges (label protocol/data semantics), direct `External -> Store` or `Store -> Store` shortcuts, and mixed procedure/owner/deadline prose paragraphs that hide contradictions across `What/How/Where/Who/When/Why`.

**Exception:** Short throwaway spikes or exploratory sketches explicitly labeled as non-normative drafts that will not be merged into production docs or code.
