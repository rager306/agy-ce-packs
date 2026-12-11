# Code-to-TLA+ Mapping & Headless TLC CLI Reference

Storage reference for the `formal-spec` pack (not discovered as a CE rule). Distilled from [tlaplus/AgentSkills](https://github.com/tlaplus/AgentSkills) (MIT) and headless Java CLI workflows.

## 1. Primitive-to-TLA+ Abstraction Mapping

| Implementation Primitive | TLA+ Abstraction | Modeling Note |
| --- | --- | --- |
| Mutex-protected critical section | Single atomic action | Split only if lock acquisition order or deadlock is under test |
| Atomic flag / version / CAS (`AtomicU64`, SHA-256 check) | `VARIABLE` + explicit precondition guard | Model compare-and-swap failure as an explicit competing branch |
| FIFO queue / bounded channel | `Seq(Item)` with `Len(q) < MaxLen` | Always enforce a finite bound in `.cfg` |
| Worker pool / active sessions / locks | Set or function `[Actor -> State]` | Start with `Actors = {A1, A2}` (or 3 actors for quorum/tie-break) |
| Multi-step async workflow (RPC + crash window) | Explicit `pc` per actor (`[Actor -> PCStates]`) | Split across `pc` states only at real interleaving/crash boundaries |
| Persistent store + in-flight cache | Separate `disk` and `cache` variables | Model crash as resetting `cache` while keeping `disk` |

## 2. Common Pitfalls Checklist

- **Missing `UNCHANGED` in a branch:** Every variable must be primed or in `UNCHANGED` on every `IF`/`CASE`/`\/` path.
- **Unbounded state space:** Counters, timestamps, or growing logs without `MaxSteps`/`MaxLen` cause TLC to run forever.
- **Over-detailed syntax translation:** Modeling local loop indices or helper calls multiplies state space without testing protocol invariants.
- **Implicit preconditions:** Every caller assumption (e.g., non-empty queue, valid token) must be an explicit guard in the action.

## 3. Headless TLC CLI Setup (No IDE MCP Required)

Requires Java (`>= 17`, e.g., OpenJDK 21) and `tla2tools.jar` from the official [tlaplus/tlaplus releases](https://github.com/tlaplus/tlaplus/releases):

```bash
# Download tla2tools.jar into a local tool cache (do not commit the jar into git repos)
mkdir -p ~/.local/share/tlaplus
curl -fsSL -o ~/.local/share/tlaplus/tla2tools.jar \
  https://github.com/tlaplus/tlaplus/releases/latest/download/tla2tools.jar

# Syntax check (SANY)
java -cp ~/.local/share/tlaplus/tla2tools.jar tla2sany.SANY specs/Model.tla

# Run TLC model checker (bounded workers, deadlocks + TypeOk + invariants)
java -XX:+UseParallelGC -cp ~/.local/share/tlaplus/tla2tools.jar tlc2.TLC \
  -workers auto -cleanup -config specs/Model.cfg specs/Model.tla
```

## 4. Minimal `.cfg` Template

```text
SPECIFICATION Spec
CONSTANTS
  Actors = {A1, A2}
  MaxItems = 2
INVARIANTS
  TypeOk
  SafetyInvariant
```
