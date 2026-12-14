# Lush — Game Design Document

**Consolidated working baseline | 15 December 2026 | Prototype 0.1.3**

This living document supersedes fragmented working notes where the decisions are known. Lush is the product name; Project Canopy remains the internal repository and deployment name. The original amendment texts v0.1–v0.7 were not all recoverable; this is a reconstruction from the available design discussion, v0.6–v0.7 summaries and the original playable implementation. Historical details not recoverable are not treated as settled. Numerical values below are prototype defaults, not final balance commitments.

## 1. Vision
Cultivate. Establish. Expand. A competitive, constructive strategy game in which players shape living forests rather than directly commanding armies. The inspiration is the strategic satisfaction of expansion and territorial competition in games such as Age of Empires, expressed through a turn-based cellular ecosystem. A small intervention should create meaningful consequences over multiple turns. Players should learn to anticipate growth, cultivate resilient cores, expand frontiers and respond to their opponent.

## 2. Design pillars
- Constructive competition: planting and ecological development form the central interaction.
- Emergent complexity from understandable local rules.
- Meaningful single-action turns rather than large batches of placements.
- Maturity matters: established forests should differ from fragile young growth; resilience should not eliminate vulnerability.
- Strategic learnability: players should recognise, repeat, construct and counter ecological patterns rather than search every legal square for incidental advantages.
- Territory must be earned, defended and capable of being lost.
- Territory, not raw tree population, is the current victory objective.
- Deterministic, readable consequences; forecasts support planning.
- Test the simplest viable ecosystem before adding wildlife or other systems.

## 3. Core loop and match
Two local players (Green and Amber) alternate turns on a fixed 15 × 15 square grid. Each chooses one legal planting or passes. Both forests evolve simultaneously once after each committed action; the next player then acts. One round comprises two moves/ticks. Default match length is 25 rounds (50 ticks); alternatives 15, 40 and 60. Green starts by default, with an option to switch. No random simulation inputs.

Each player starts with a symmetrical 2 × 2 grove of young trees (age 2); zero-based Green rows and columns 3–4, Amber mirrored across both axes. Starting age can instead be 0 or 4. A planting creates an age-0 friendly tree on an empty cell adjacent to any friendly tree, including diagonals. No planting outside this range. Pass always remains available until match completion. No extinction recovery in the current prototype.

## 4. Ecosystem
Moore neighbourhood: up to eight adjacent cells; fixed boundaries, no wrapping. The simulation evaluates all cells against the same post-action, pre-tick board. Existing trees survive or die; surviving trees increase age by one. Empty cells with exactly three or four occupied neighbours generate an age-0 tree of the majority owner; equal ownership counts prevent birth. Newly born trees do not participate in the same tick.

| Stage | Age in ticks | Inclusive survival neighbour count | Territory weight |
|---|---:|---:|---:|
| Seedling | 0–1 | 2–5 | 1 |
| Young | 2–3 | 2–6 | 2 |
| Mature | 4–7 | 1–8 | 3 |
| Grandfather | 8+ | 0–8 | 4 |

Survival counts both owners. Age is assessed before the tick. Under defaults, grandfather trees cannot die from isolation or overcrowding; this is a deliberate test assumption, not a final commitment.

## 5. Territory and victory
For each cell, sum each owner's tree influence from Chebyshev distance d ≤ 2. Contribution = stage weight × (3 − d). An owner qualifies at influence ≥ 6. If only one qualifies it owns the cell. If both qualify, a difference ≥ 6 awards the cell to the stronger owner; otherwise contested. If neither qualifies, neutral. Occupancy does not override ownership. Each controlled cell scores one; neutral and contested score neither player. At the final tick, highest territory wins; equal scores draw. Tree counts are informational.

## 6. Experimental switches
Rules apply only upon starting a match. Default configuration isolates maturity and territory.

| Switch | Default | Behaviour |
|---|---|---|
| Age-dependent survival | On | When off, all ages survive only with 2–5 neighbours |
| Mature-parent reproduction | Off | Birth additionally needs at least one winning-owner neighbour aged ≥ 4 |
| Enemy dominance death | Off | Otherwise surviving tree dies if at least two enemy neighbours and enemies outnumber friendly neighbours |
| Thinning | Off | Alternative single action removes a friendly tree before the tick |

These are experiments, not committed final mechanics. Enemy dominance applies to all ages, including grandfather trees, after density survival checks. Shared resource competition, accumulated stress and maturity-dependent resource demand are proposed research directions only, not implemented or approved gameplay rules.

## 7. Player information
Show territory scores, population, current player, round/tick, legal planting locations, stage-distinct trees and contested tiles. Selection previews the next tick without committing. Display predicted births, deaths, maturity changes and territory changes; inspect individual cells for neighbour counts, influence and survival verdict. Confirm, clear, pass and undo are supported. Forecast and territory overlays can be hidden. Player-facing diagnostic UX is deferred until rules stabilise.

The separate Lush Laboratory shares the deterministic engine with the game. It supports board and age editing, rewind, position import/export, pass-relative move analysis and two-ply adversarial search. Diagnostic overlays show neighbour counts, friendly support, enemy pressure, age, survival, death causes, births and comparison against default rules or a single toggled rule. Inspection is non-destructive by default. Experimental rules require explanation, visualisation and measurement.

## 8. Design evidence and unresolved questions
Available playtesting discussions favour single placement and age-dependent density/survival. Earlier binary survival rules produced hollow forests and dense interior collapse; reciprocal destruction was also observed. The desired outcome is a resilient established core with a dynamic frontier. The v0.6 discussion identified age-dependent overcrowding as a candidate; v0.7 made maturity foundational. These qualitative findings do not establish final balance.

Recent playtesting reports early equilibrium and territory saturation, many moves equivalent to passing, and rare opportunities to push back opposing forests. One placement removed three enemy trees but was discovered by trial rather than planned. The key question is whether strategic depth exists but is hard to recognise, or whether the rules do not support deliberate construction and counterplay. See [playtesting evidence](PLAYTESTING.md) and [decision register](DECISIONS.md).

Open questions: Does territory create compelling choices? Can players meaningfully respond to opposing forests? Do maturity and grandfather trees create attachment and strategic value or stagnation? Can losing players recover? Does the first player have an advantage? Does a 25-round match sustain interest? Does extinction require recovery? Does forecasting improve agency or remove too much uncertainty?

## 9. Playtesting and telemetry
First round: play default rules, preferably against another human, and report memorable moments, confusion, frustration, clever moves, attachment, boredom, desire to replay. Do not require formal reports or solutions.

Recording schema v1 stores build/ruleset identity, initial configuration and board, ordered actions, resulting board snapshots, territory, births, deaths and maturity transitions, final outcome. Complete matches automatically archive locally; individual and bulk JSON export allow sharing for analysis. Undo truncates the active action history. Undo after completion creates a new recording identity while retaining the original completed result. No data is automatically uploaded. Browser storage capacity and deletion/eviction are limitations. Replay, automated match running and recording opt-out are deferred. Legacy engine parity tests are implemented but execution is not yet verified.

Future analytical measures: first-player win rate, survival by maturity, territory progression, legal action counts, grandfather prevalence, natural versus manual growth, comeback rate, saturation, stable/oscillating patterns. Future AI policies may compare expansion, defensive cultivation and territory optimisation; none is yet implemented.

## 10. Scope and roadmap
Current milestone: Strategic Depth Discovery — validate the deterministic tree-only strategic loop. Measure agency against passing, investigate sustained territorial pushback and repeatable, recognisable, constructible and counterable patterns. Verify the laboratory and test suite first, then evaluate existing experimental rules independently. Preserve the baseline and change one meaningful mechanic at a time. Wildlife is a later design direction, not specified or implemented yet. Online multiplayer is not required for the current prototype. Replay and automated testing follow the recording format when needed. Final platform, presentation, progression, species and broader ecological mechanics remain unspecified here.

## 11. Implementation and version history
- 0.1: baseline playable HTML; archived at [prototypes/v0.1.html](../prototypes/v0.1.html).
- 0.1.1: versioned JSON recording, local current/last match storage, completion download.
- 0.1.2: persistent completed-match archive, individual and bulk export, deletion, migration of last completed recording. Gameplay unchanged.
- 0.1.3: shared simulation engine, Lush naming, separate laboratory, pass-relative move analysis and two-ply search.
- Unreleased laboratory update: diagnostic overlays, rule comparison and non-destructive inspection; browser verification outstanding. No gameplay rule changes.
- Current source: [index.html](../index.html).
- [Playable build](https://adamrsingle.github.io/Project-canopy/).
- [Recording format](match-recording.md).

See [roadmap](ROADMAP.md), [experiments](EXPERIMENTS.md), [session context](CONTEXT.md) and [changelog](../CHANGELOG.md) for current status.

Design revisions and prototype build versions are separate. Update this document when decisions change, and explicitly distinguish implemented defaults, experiments and unresolved design questions.
