# Lush

**Cultivate. Establish. Expand.**

Lush is a competitive, constructive, turn-based ecological strategy game. Players shape living forests through simple actions and deterministic ecological interactions, competing for territory rather than directly commanding armies.

Project Canopy remains the internal repository name and deployment path for compatibility.

## Play and experiment

- [Play Lush](https://adamrsingle.github.io/Project-canopy/) — prototype 0.1.3, local two-player.
- [Lush Laboratory](https://adamrsingle.github.io/Project-canopy/laboratory.html) — separate developer sandbox, board editing, diagnostic overlays, rule comparison and move analysis.

The playable baseline uses ruleset `canopy-0.1`. Experimental switches are not final design commitments. Match recordings remain local to the browser unless explicitly exported and shared.

## Project documentation

| Document | Purpose |
|---|---|
| [AGENTS.md](AGENTS.md) | Development and AI session instructions |
| [Current context](docs/CONTEXT.md) | Start here for a new session |
| [Game design document](docs/GDD.md) | Current design and baseline rules |
| [Decision register](docs/DECISIONS.md) | Decisions, rationale and status |
| [Playtesting](docs/PLAYTESTING.md) | Qualitative evidence |
| [Experiments](docs/EXPERIMENTS.md) | Hypotheses, methods and results |
| [Roadmap](docs/ROADMAP.md) | Priorities and deferred work |
| [Match recording](docs/match-recording.md) | JSON format and compatibility |
| [Changelog](CHANGELOG.md) | Implementation history |

## Development

The game and laboratory are static browser applications sharing `src/engine.js`. The laboratory also uses `src/analysis.js`. Serve the repository with a local static web server (for example, `python -m http.server 8000`) and open the game or laboratory in a browser.

Run the existing regression suite with Node.js:

```sh
node --test tests/*.test.cjs
```

Test execution and browser verification are currently outstanding; see the context and roadmap for status. The original prototype is preserved in `prototypes/v0.1.html`.

## Current milestone: Strategic Depth Discovery

Establish meaningful, learnable competition using one tree species and simple player actions. Investigate agency decay, territorial pushback and repeatable, counterable strategies before adding richer systems. Preserve the playable baseline, commit small changes frequently, and document experimental evidence and design decisions.
