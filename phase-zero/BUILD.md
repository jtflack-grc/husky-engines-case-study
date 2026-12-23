# Reproduce the reference implementation

From repository root, Python 3.12:

```sh
python -m pip install -r phase-zero/requirements.txt
python phase-zero/tools/validate.py
python -m unittest discover -s phase-zero/tests -v
python phase-zero/tools/build.py
python phase-zero/tools/build.py --check
python -m http.server 8000 --directory docs
```

Visit http://localhost:8000. The app is static, read-only and has no backend. It can also be opened from `docs/index.html` directly. IBM Plex Sans is bundled under its separate OFL license, so no external font request is required.

## Canonical data and generated artifacts

- [data/husky.json](data/husky.json) contains the normalized working snapshot of the original Phase Zero narrative registers. The narrative documents remain the analytical explanation; future structured changes belong in the JSON register and should be reconciled with the narrative.
- [schema/register.schema.json](schema/register.schema.json) validates types, allowed states and shape. Python checks references, date/approval/precondition integrity, source version flags and cycles.
- `tools/build.py` deterministically generates [DECISION-REPORT.md](DECISION-REPORT.md) and `docs/data.js` including a register hash and potential downstream impact mapping. The frontend consumes only this generated data. Edit the JSON, not the generated output.
- Evaluate a different date with `--as-of YYYY-MM-DD`; default is the snapshot date for reproducibility. Preview scope of a source change with `python phase-zero/tools/validate.py --impact S05`.
- The impact model is conservative: relevance links may overinclude candidate decisions; it is intentionally not a causal graph or sufficient reason to invalidate all approvals. Direct superseded-source links are flagged; stale evidence for an accepted request or released gate is rejected. Human review must determine the actual decision impact.
- Gate status is a record of approval, not urgency or a predicted success probability. All baseline gates are held; proposed discovery, safety escalation and planning are separate recommendations. Conditional releases require documented scope, owner, expiry and exclusions; they do not satisfy released-gate prerequisites. Neither the validator nor a populated approval record authenticates a human authority or proves evidence is complete or correct.
- Test fixtures are synthetic in-memory mutations, not additional Husky facts. The validation pipeline verifies integrity and reproducibility, not operational effectiveness, legal applicability or safety.

## GitHub Pages deployment

For this fork use Settings → Pages → Deploy from a branch → main → /docs. This publishes committed static assets including the generated data. Enable GitHub Actions in the fork's Actions tab if needed to run the integrity workflow. No custom domain, credentials, cloud services or storage required. The CI validation job is read-only and checks the committed generated artifacts for drift; it does not auto-approve gates or modify source data.

## Licensing

See [LICENSING.md](LICENSING.md) for separate licensing of original Phase Zero work, upstream case and bundled fonts.
