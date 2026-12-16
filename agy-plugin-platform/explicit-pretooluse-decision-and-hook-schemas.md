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

- `PreToolUse` hooks and their inline error fallbacks must always exit `0` with an explicit JSON `decision` (`allow`, `ask`, `force_ask`, or `deny`) — never empty `{}` (which older `agy` versions treat as a tool denial).
- Match flat vs. grouped `hooks.json` schemas strictly: `SessionStart`, `PreInvocation`, `PostInvocation`, and `Stop` use flat command arrays, while `PreToolUse` and `PostToolUse` require grouped `{"matcher","hooks"}` entries. `PostToolUse` `overwriteResult` handlers must fail open with `{}` when `result` is absent, below threshold, or on any error.
- Never attach `metadata` to `injectSteps[].systemMessage` (causes a Go `protoreflect` panic on `agy >= 1.5.25` that silently drops the step); emit `{ systemMessage: { systemMessage: "..." } }` only, bound to `rootConversationId || parentConversationId || conversationId` and gated to rare state transitions.

**Exception:** None.
