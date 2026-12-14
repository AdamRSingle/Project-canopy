# Match recording — schema version 1

## Purpose
Capture deterministic matches for human review, future replay and automated simulation verification. Recording is enabled automatically and is observational; it does not determine gameplay.

## Single match
Top-level fields:
- schemaVersion: 1.
- game, build, ruleset: identity and compatibility metadata. Prototype build changes do not necessarily change ruleset.
- matchId: unique recording identifier.
- startedAt: UTC ISO timestamp.
- board: width, height, indexing (zero-based row-major), boundary (fixed).
- players: owner IDs and names (1 Green, 2 Amber).
- settings: rounds, first, age, repro, competition, thin, startingAge.
- mechanics: birth counts, neighbourhood, age-dependent survival ranges and stage thresholds, planting range, actions/ticks per turn, territory radius, threshold and margin. Interpret settings alongside mechanics and ruleset; when age-dependent survival is disabled, use 2–5 for every stage.
- initial: snapshot.
- turns: ordered turn objects.
- status: in_progress or completed.
- result: null until completed; then winner (1, 2 or null for draw), territory and completedAt.

## Turn object
tick is one-based and increments once per committed action. player is the acting owner. action.type is plant, thin or pass; plant/thin include zero-based action.cell. Cell index = row × board width + column.

births: natural births during the simulation tick, each with cell and owner.
deaths: simulation deaths, each with cell, owner, age and cause (Isolation, Overcrowding or Enemy dominance). A manually thinned tree is represented by the action, not this list.
maturityChanges: surviving trees changing stage, with cell, owner, from and to (stage indices 0–3).
after: post-tick snapshot.

A snapshot has trees (sparse array of cell, owner, age; absent cells are empty) and territory (four counts in order neutral, Green, Amber, contested). All counts sum to board area. Stages are derived from ages, not separately stored.

## Replay contract
Start from initial, apply each action to the preceding board, then evaluate one simultaneous simulation tick using the recorded ruleset and settings. Compare calculated states against after snapshots. No RNG is needed for gameplay. Match IDs and wall-clock timestamps are metadata, not simulation inputs. Undo truncates active turns; after a completed match, undo forks to a new match ID while preserving the completed archive entry.

## Bulk archive
A JSON object with schemaVersion: 1, format: canopy-match-archive, exportedAt (UTC ISO timestamp), matches (array of single-match objects). Individual match JSON remains compatible with build 0.1.1.

## Browser persistence
Local storage keys:
- canopy.match.current.v1: latest active recording; not a resume-game feature.
- canopy.match.completed.v1: most recently saved completed recording.
- canopy.match.archive.v1.<matchId>: each completed recording.

Build 0.1.2 migrates the previous last-completed record into the archive. Match completion also requests an individual browser download. Archive entries can be downloaded individually, exported together or deleted. Automatic download behaviour is browser-dependent. Data stays on the device/browser origin; no network upload. Local storage is finite and may be cleared or evicted. Export backups periodically. Incomplete matches can be manually exported; only completed games enter the archive automatically.

## Validation status
Source implementation committed; end-to-end browser/iPhone testing remains outstanding. Replay, automated simulation runner and recording opt-out are intentionally deferred.
