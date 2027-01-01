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

- Default mechanical scouting, log triage, file extraction, and routine diff-check subagents to a fast tier (`flash` — or `flash_lite` for single-shot skip triage — in Antigravity `invoke_subagent`, `inherit` for session-model reviewers, or OMP `task` `scout`/`reviewer` on the fast `smol` tier) instead of inheriting frontier or high-effort models, and combine related review angles into 2–3 focused lenses rather than spawning 6–8 narrow leaves on small or medium diffs. For Compound Engineering `>= 3.43` cross-model peers on Antigravity (`acpx`), default to `gemini-4-neon` (fallback `gemini-helium`) at `high` using base model IDs without effort suffixes (`#2280`), and never pin `claude-*` or `xhigh` models for routine workers unless explicitly requested. Remember `agy >= 1.6.0` runs subagents and `run_workflow` non-interactively (max nesting depth `5` in `1.6.4`), `agy >= 1.6.2` executes up to `16` parallel-safe tool calls per turn, `agy >= 1.6.1` `read_file` omits `<line>:` prefixes by default, and `gemini-helium-xhigh` currently suffers a mid-turn prefix-cache retention drop (`#2989`).
- Target built-in generic subagent types in skill prompts and orchestration configs rather than custom agent definitions whenever custom agents carry a quota multiplier or silent frontmatter `model:` overrides (`#2716`).
- Before spawning parallel `/swarm` workers, pre-schedule write waves deterministically (land shared `EXCLUSIVE_LOCK` spine/type/schema edits in Wave 1 before parallel disjoint leaves in Wave 2+), always pass an explicit `model` on `swarm(action:"add")` (`#2695`), embed required rules in worker briefs because native `/swarm` skips installed plugin `hooks.json` and `rules/` (`#2739`), and explicitly `kill` finished workers (or prune hidden workers with `agy conversations clean --hidden --agent` on `agy >= 1.6.7`).
- Avoid workflow designs that require mid-session effort changes, unnecessary high-context `enter_plan_mode` toggles, repeated `manage_task(status)` polling (set `NotificationTimeoutSeconds` instead), or long unattended polling daemons inside high-context sessions; externalize progress and verification criteria on disk before long `/goal` or multi-compaction autonomous loops, and route bulk screenshot or image inspection through read-only subagents that emit text-only findings.

**Exception:** Workflows explicitly configured for deep cross-model peer review, a user-specified model tier, or direct visual inspection.
