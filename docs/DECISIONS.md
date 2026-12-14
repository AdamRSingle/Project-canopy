# Lush — decision register

Living append-only decision history. Accepted baseline decisions are not final balance decisions. Supersede rather than erase; link evidence and replacement decisions. Reconstructed from design discussions and implemented baseline; original v0.1–v0.7 amendment texts are not fully available.

| ID | Status | Decision and rationale | Consequences |
|---|---|---|---|
| ADR-0001 | Accepted | Deterministic simultaneous ecological tick after each alternating action. Emergence should be reproducible and understandable. | Shared engine, reproducible recordings; no random gameplay inputs. |
| ADR-0002 | Baseline | One planting per turn adjacent to friendly trees, or pass. Early testing found single placement interesting. | Preserve for controlled experiments; revisit only with evidence. |
| ADR-0003 | Baseline | Age-dependent survival counters hollow forests and interior collapse. | Grandfather immunity is a test assumption, not a protected final rule; current stagnation may require revising it. |
| ADR-0004 | Under evaluation | Score territory instead of population to encourage positional play. | Current influence formula is experimental; test whether land is contestable. |
| ADR-0005 | Accepted | Separate developer laboratory from playable baseline; share simulation engine. | Diagnostics and experiments must not silently change live gameplay. |
| ADR-0006 | Accepted | Automatically archive completed matches locally as versioned JSON. | No server upload; individual/bulk exports, preserve schema compatibility; storage limits apply. |
| ADR-0007 | Accepted | Strategic learnability: players should recognize, construct and counter repeatable patterns, not brute-force tiles. | Assess human readability alongside computational advantage. |
| ADR-0008 | Research constraint | Retain one species and simple actions during core investigation; Go demonstrates identical pieces can support strategy. | Defer wildlife, special attacks, currency, new units and random destruction. |
| ADR-0009 | Accepted | Every experimental mechanic needs explanation, visualization and measurement. | Improve laboratory before introducing resource/stress rules; player-facing UX deferred until rules stabilize. |
| ADR-0010 | Accepted | Game title is Lush (user's chosen name). | Keep repository Project-canopy, Pages URL, storage keys and ruleset IDs for compatibility. |
| ADR-0011 | Accepted design goal | Maturity increases resilience, not invulnerability; territory must be earned, defended and capable of being lost. | Investigate pressure and counterplay without reintroducing hollow forests. |
| ADR-0012 | Accepted workflow | Small logical commits, regression checks, preserve baseline and maintain canonical repository context. | New sessions read AGENTS and context; document decisions and failed experiments. |
| ADR-0013 | Accepted | Diagnostic inspection must not inadvertently edit experimental boards. | Inspect is default; editing is explicit. Comparison forecasts same board with alternate rules, before advancing time. |

## Proposed, not adopted
- Shared finite-resource competition, cumulative ecological stress, maturity-dependent resource demand. Evaluate independently; no implementation or approval of numerical rules yet.
- Pattern catalogue and automated opponents after baseline verification and agency experiments.
