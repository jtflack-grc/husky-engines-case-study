# Phase Zero | Establishing the Assurance Boundary

**An engagement inception and evidence-readiness assessment**  
Husky Engines • Version 1.1 • 2026-12-23  
John Flack / jtflack-grc

> Evidence readiness precedes assurance.

This is an independent companion to the [Husky Engines case study](../README.upstream.md), authored by **Ky Kyler** and shared through the GRC Engineering Club. It adds an engagement-lead / assurance-architect perspective to the existing analyst, auditor, GRC engineer and security engineer roles. The case's ambiguity is a useful teaching feature: this contribution turns incomplete knowledge into explicit discovery work, not a reason to abandon the exercise.

## Engagement decision

Proceed with targeted discovery and immediate, proportionate safety and security triage. Defer enterprise-wide compliance conclusions, production control implementation, quantitative loss estimates and binding tool procurement until their respective evidence gates are satisfied. Do not interpret this as a blanket suspension of engineering or a finding that every unidentified control is absent.

The two AWS accounts are plausible administrative groupings, not demonstrated trust, authorization or data boundaries. The same distinction applies to the vehicle fallback architecture, cellular redundancy and supplier relationships.

| Deliverable | Purpose |
| --- | --- |
| [01 — Inception brief](01-inception.md) | Mandate, working constraints, initial priorities and mobilization |
| [02 — Methodology](02-methodology.md) | Repeatable evidence-readiness process and decision-grading rules |
| [03 — Scope and boundaries](03-scope.md) | Provisional scope of discovery, obligations screening and unresolved interfaces |
| [04 — Evidence and assertions](04-evidence-register.md) | Traceable source facts, conflicts and limitations |
| [05 — Preliminary findings](05-preliminary-findings.md) | Actionable issues, hypotheses and bounded recommendations |
| [06 — Evidence requests](06-evidence-requests.md) | Targeted requests, proposed owners and acceptance criteria |
| [07 — Decision gates](07-decision-gates.md) | Criteria to release downstream work and residual restrictions |
| [08 — Reusable worksheet](08-workbook.md) | Copy-ready register templates for another engagement |

## Executable reference implementation

[Canonical register](data/husky.json) · [JSON schema](schema/register.schema.json) · [Generated decision report](DECISION-REPORT.md) · [Build and test](BUILD.md) · [Static explorer](../docs/index.html)

The validator checks integrity, references and recorded approval prerequisites. It cannot authenticate evidence or establish compliance. All baseline gates are held, including those for which limited planning or urgent triage is recommended.

## Reproducibility and boundaries

Analysis baseline: [upstream commit d022909](https://github.com/GRCEngClub/husky-engines-case-study/tree/d0229092d561dee82e7dd54b6bc8165b0b80e9c3). Source references in this folder point to the original case files retained in this fork. Reconcile against the pinned revision before using later source changes.

* All organizations, events, people and records in the scenario are fictional case materials.
* A fact about what an exhibit reports is not independent verification of the underlying business condition.
* No actual Husky systems were accessed, sampled, scanned or tested. No architecture, data, control evidence or counts were fabricated.
* Owners, schedules, procedures and decision criteria proposed here are recommendations, not supplied facts.
* Neither regulatory applicability nor vehicle safety certification is determined by this work. Qualified counsel and safety engineering retain their respective decision authority.
* The upstream case files and exhibits are unchanged; its original README is preserved verbatim in [README.upstream.md](../README.upstream.md). Our root README introduces Phase Zero. This contribution does not purport to license or relicense upstream content. Original Phase Zero code is MIT-licensed and original prose/analysis CC BY 4.0; see [Licensing](LICENSING.md).

No external announcement or upstream pull request is implied.
