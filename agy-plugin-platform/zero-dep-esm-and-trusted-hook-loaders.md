---
title: "Write Antigravity hooks as zero-dependency Node ESM loaded strictly from trusted plugin roots"
applies_when:
  - creating or modifying hooks.json or hook entrypoint scripts in an Antigravity plugin
  - reviewing cross-platform plugin compatibility across Linux, Windows cmd/PowerShell, and WSL
  - storing writable hook state or handling WSL UNC paths in synchronous hooks
tags: [antigravity, hooks, security, cross-platform, esm]
status: settled
---

Antigravity hooks execute across Linux `sh`, Windows `cmd`, and WSL, so their runtime loader and I/O must be zero-dependency, portable, and safe against untrusted workspaces.

- Implement all hook and helper scripts as zero-dependency Node.js ESM (`.mjs`, Node `>= 20`); never invoke `python3` or `.sh` from `hooks.json`.
- Inline ESM loaders in `hooks.json` must probe only trusted installation roots (`PLUGIN_ROOT`, `AGY_PLUGIN_ROOT`, `GEMINI_HOME/config/plugins/<name>`, `~/.gemini/config/plugins/<name>`) — never workspace-relative `.agents/plugins/<name>` or `.`, and never shell-expand `$PLUGIN_ROOT` directly in `hooks.json`.
- Store writable state under `PLUGIN_DATA` or `os.tmpdir()` (never hardcoded `/tmp/` or user home paths), skip slow `git` probes on `\\wsl$\` / `\\wsl.localhost\` UNC paths, and read `process.stdin` asynchronously with a byte cap and `unref()` watchdog rather than blocking `fs.readSync(0, ...)`.

**Exception:** Standalone offline CLI tools invoked manually by a user (never from `hooks.json`) may accept explicit user-supplied target paths.
