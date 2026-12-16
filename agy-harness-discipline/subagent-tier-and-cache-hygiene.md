---
title: "Configure subagent model tiers for workload complexity and design skills to preserve prompt-cache stability"
applies_when:
  - authoring or updating agent skills, review prompt packs, or multi-agent orchestration scripts
  - designing workflow automation, swarm briefs, or tool hooks that delegate work across subagents
  - building skills or scripts that inspect screenshots, binary media, or long-running background jobs
tags: [subagents, prompt-cache, quota, orchestration]
status: settled
---

Skills, orchestration configs, and delegation templates should route mechanical work to fast model tiers and avoid workflow patterns that bust prompt prefix caches.

- Default mechanical scouting, log triage, file extraction, and routine diff-check subagents to a fast tier (`flash`, mid-tier, or OMP `task` `scout`/`reviewer` on the fast `smol` tier) instead of inheriting frontier or high-effort models, and combine related review angles into 2–3 focused lenses rather than spawning 6–8 narrow leaves on small or medium diffs.
- Target built-in generic subagent types in skill prompts and orchestration configs rather than custom agent definitions whenever custom agents carry a quota multiplier.
- Avoid workflow designs that require mid-session effort changes, unnecessary plan-mode toggles, or long unattended polling daemons inside high-context sessions, and route bulk screenshot or image inspection through read-only subagents that emit text-only findings.

**Exception:** Workflows explicitly configured for deep cross-model peer review, a user-specified model tier, or direct visual inspection.
