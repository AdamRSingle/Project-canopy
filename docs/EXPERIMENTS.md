# Experiment register

Status labels: proposed, implemented/unverified, measured, concluded. Do not report a hypothesis as a result.

| ID | Status | Hypothesis / method |
|---|---|---|
| EXP-001 | Proposed | Measure agency decay on baseline: fraction of non-pass actions identical to pass, territory-changing actions, enemy outcomes removed, unique outcomes and three-tick differences. Sample across ticks and multiple matches. |
| EXP-002 | Implemented rule; unmeasured | Enemy dominance: at least two enemy neighbours and enemies outnumber friendly; applies after density checks at all ages. Compare identical boards with this toggle on/off. Check pushback vs reciprocal destruction. |
| EXP-003 | Implemented rule; unmeasured | Mature-parent reproduction may slow expansion; compare with baseline independently. |
| EXP-004 | Implemented rule; unmeasured | Thinning may restore agency by allowing density manipulation. |
| EXP-005 | Proposed | Shared resource competition may make expansion impose costs; specify simple deterministic rule and overlay before testing. |
| EXP-006 | Proposed | Accumulated visible stress may enable threats and responses over multiple turns. |
| EXP-007 | Proposed | Maturity-dependent resource demand may balance resilience and territory power. |

## Protocol
Preserve canopy-0.1 control, use same initial board and explicitly record settings/actions, change one factor at a time. Use matched scenarios and swapped player starts where feasible. Measure effects relative to pass, distinguish prevented births from actual deaths, distinguish passive three-tick persistence from adversarial planning. Record sample sizes, limitations, failures and decision links. A two-ply search is one action plus one reply, not a multi-turn plan. Human playtests remain essential.

## Pattern studies
Candidate categories: offensive pressure points, defensive groves, growth corridors, territorial bridges and traps. None validated yet. Save repeatable position JSON, action sequence, expected outcomes, counterplay and readability notes.
