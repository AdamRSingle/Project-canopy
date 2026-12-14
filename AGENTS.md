# Lush development instructions

Repository: AdamRSingle/Project-canopy. Product name Lush. Read docs/CONTEXT.md first, then GDD.md, DECISIONS.md, ROADMAP.md, PLAYTESTING.md, EXPERIMENTS.md and match-recording.md as relevant. Inspect current code and recent commits; repository is canonical, conversation memory is supplementary.

- Keep deterministic rules in src/engine.js, shared by game and laboratory.
- Preserve baseline canopy-0.1 and recording schema/storage compatibility. No silent rule changes.
- Commit small coherent changes frequently. Run node --test tests/*.test.cjs where available; report actual results, not merely written tests. Verify browser behavior separately.
- Experimental mechanics require explanation, visualization and measurement. Record hypotheses and results separately; do not claim unperformed experiments.
- Keep laboratory changes separate from game UX. Inspect should be non-destructive.
- Update GDD for accepted current design, DECISIONS for rationale/supersession, PLAYTESTING for observations, EXPERIMENTS for evidence, ROADMAP and CONTEXT for handover, CHANGELOG for implementation.
- Do not upload private match recordings unless explicitly authorized. Public repository and local play sessions are distinct.
- At session end report commits, validation and blockers. No promises of background work.
