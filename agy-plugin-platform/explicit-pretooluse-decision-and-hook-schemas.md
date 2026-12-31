---
title: "Emit explicit PreToolUse decisions, match flat vs grouped hook schemas, and omit metadata from injectSteps"
applies_when:
  - writing or modifying PreToolUse, PostToolUse, PreInvocation, PostInvocation, SessionStart, or Stop hooks
  - editing hooks.json event matchers or injectSteps systemMessage payloads
  - debugging silently dropped hooks, unexpected tool denials, or prompt-cache churn from hooks
tags: [antigravity, hooks, pretooluse, posttooluse, schema]
status: settled
---

Hook wire payloads must follow Antigravity's exact schema across versions so hooks neither break tool calls nor silently drop.

- `PreToolUse` hooks and their inline error fallbacks must always exit `0` with an explicit JSON `decision` (`allow`, `auto_approve`, `ask`, `force_ask`, or `deny`) and a non-empty `reason` on `deny` (`agy 1.6.5` flags empty deny reasons) — never empty `{}` (fixed in `CLI 1.5.30` / `App 2.41.1` `#2427`, still defensive for older/org hooks). Remember non-admin `PreToolUse` hooks fail open on crash/timeout (`#2758`), so set `hooks.json` `timeout >= 10` with an internal JS watchdog `<= 4.5s` for cold-start headroom.
- Match flat vs. grouped `hooks.json` schemas strictly (`SessionStart`, `PreInvocation`, `PostInvocation`, `Stop` flat; `PreToolUse`, `PostToolUse` grouped) and never put path-manifest keys (`entries`, `exclude`, `inherits`) in `hooks.json` (`agy 1.6.7` rejects them). Plugin `hooks.json` is cached in memory until restart (`#2787`).
- For `Stop` hooks that re-enter the execution loop, emit canonical `{ decision: "continue", reason }` (verified on `agy 1.6.7`, matching `hooks.md`) and exit `{}` when `payload.continuationActive === true` or `executionNum > 0` to prevent continuation loops.
- Never attach `metadata` to `injectSteps[].systemMessage` (causes a Go `protoreflect` panic on `agy >= 1.5.25` that silently drops the step); emit `{ systemMessage: { systemMessage: "..." } }` only, bound to `rootConversationId || parentConversationId || conversationId` and gated to rare state transitions.

**Exception:** None.
