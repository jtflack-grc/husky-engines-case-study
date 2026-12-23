# Phase Zero · Playable assurance simulation

[Open the live simulation](https://jtflack-grc.github.io/husky-engines-case-study/sim/) · [Reference explorer](../index.html)

The fictional Husky Engines engagement is the first scenario for a deterministic, browser-local assurance engine. Players adopt one of five professional backgrounds, customize a monogram avatar, investigate case observations, choose decisions, request missing records, manage abstract work blocks and hypothetical spending, and generate a defensible engagement report. There is no universal correct path, numeric compliance score or live system interaction.

## Running locally

From the repository root:

```bash
python -m http.server 8080 --directory docs
# Open http://localhost:8080/sim/
node --test phase-zero/tests/simulation.test.cjs
```

No build step, API key, network service or external dependency is required. The hosted pages share the original read-only generated register (`docs/data.js`).

## Architecture

| Component | Purpose |
| --- | --- |
| `husky.js` | Scenario package: roles, effort/budget ceilings, encounter metadata, simulated dialogue, prerequisite rules, choices, source IDs, request IDs, and feedback. |
| `engine.js` | Scenario-independent validation, deterministic action transitions, effort/spend/hire limits, evidence snapshots, journal replay, recommendation-only gate review and report rendering. |
| `ui.js` | Local character creation, work board, conversations, reviewed evidence, decision journal, debrief, exports and local persistence. |
| `index.html` / `sim.css` | Static i on GRC frontend. |
| `phase-zero/tests/simulation.test.cjs` | Node's built-in test runner tests referential integrity, unlocks, resource bounds, evidence-at-decision, corrections, save replay, and report safeguards. |

The browser uses IndexedDB for the current engagement, falling back to localStorage if unavailable or to the current session if blocked. Persistence is on the device and origin only, not synced or authenticated. Export a Markdown report or JSON audit trail before clearing browser storage. A new engagement replaces the current local save only when the player starts the new character. The character screen also offers an explicit clear-local-save control. The engine's replay function validates saved input actions and recomputes state; there is no JSON import UI in v1.

## Scenario authoring

A package needs:

- IDs, title, version, limits, initial source IDs, roles with specialties and reflection questions.
- Encounters with stable IDs, optional `after` (all prior decisions), `any` (one of), and `minBlocks` prerequisites; case-packet source IDs; contact, dialogue, options and labels.
- Choices with stable IDs, work block cost, optional simulated spend/hire, required source IDs, request IDs, escalation/decision tags, warning flags, simulated response and explanatory feedback.
- Critical escalation topics matched by tags and an assurance reference register containing the referenced source records, requests, and decision gates.

`validateScenario` checks the package against that register. `newRun`, `review`, `choose`, and `finish` return new states without mutating the reference register. `restore` replays the recorded review/decision inputs. Role-specialty review is free; other new packet reviews cost one abstract work block. Available evidence can support an action but does not establish control effectiveness. Decisions may be revised at extra effort; history, spend and staffing commitments are retained. Prerequisites and resource ceilings always apply. A different scenario can reuse the engine with its own register and scenario package; v1 UI is configured for Husky Engines.

## Attribution and constraints

Original fictional case: Ky Kyler / GRC Engineering Club, analyzed revision `d0229092d561dee82e7dd54b6bc8165b0b80e9c3`. The original case and exhibits are not relicensed. Dialogue and branching consequences are newly authored, fictional teaching material; the case records are separately identified and link to their pinned original sources. No new real or simulated primary artifacts are fabricated. All evidence requests remain unreceived, and all original decision gates held. A simulated discussion does not represent actual sponsor approval. This project is educational, not legal advice, a safety disposition or an audit opinion.

The engine and UI are MIT; original simulation scenario writing/selection is CC BY 4.0 to the extent rights are held. Refer to [licensing boundaries](../../phase-zero/LICENSING.md) for exclusions and attribution. i on GRC branding and third-party fonts have separate terms.
