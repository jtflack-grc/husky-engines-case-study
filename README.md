# Phase Zero
### Evidence readiness precedes assurance.

**An engagement inception and assurance-boundary methodology**  
John Flack · [jtflack-grc](https://github.com/jtflack-grc) · v1.1

Phase Zero is a practitioner-oriented approach to the work that precedes control testing, compliance assessment, risk quantification, and remediation: establishing what is known, what remains unresolved, and which decisions the available evidence can actually support.

The first worked application is **Husky Engines**, a fictional autonomous-vehicle business operating across cloud, AI, physical safety, healthcare logistics, government contracting and third-party supply chains. The original case was authored by Ky Kyler and shared through the GRC Engineering Club.

## Why Phase Zero?

A company can provide a system inventory without establishing its trust boundary. A management assertion can describe a control without demonstrating its operation. A stakeholder can request a report without establishing a binding obligation.

Phase Zero turns these gaps into explicit discovery, evidence requests, and decision criteria. It avoids both premature assurance claims and the opposite error of delaying urgent escalation until every unknown has been resolved.

```mermaid
flowchart LR
  A[Decision mandate] --> B[Provisional scope]
  B --> C[Source facts and assertions]
  C --> D[Evidence sufficiency]
  D --> E{Decision gate}
  E -->|Sufficient| F[Bounded downstream work]
  E -->|Insufficient| G[Targeted evidence request]
  G --> C
  C --> H[Urgent issue triage]
```

The engagement lead or assurance architect establishes the conditions under which the analyst, auditor, GRC engineer and security engineer can do their work credibly.

## Explore the interactive reference implementation

**[Phase Zero GitHub Pages explorer](https://jtflack-grc.github.io/husky-engines-case-study/)** · [Generated decision report](phase-zero/DECISION-REPORT.md) · [Reproduce and validate](phase-zero/BUILD.md)

The static reference application reads from a generated snapshot of the [canonical structured register](phase-zero/data/husky.json). It includes an evidence explorer, scope register, discovery requests and decision gates. Its data is checked for structural integrity, not presumed to establish operating effectiveness.

## Play the assurance engagement

**[Enter the Husky Engines simulation](https://jtflack-grc.github.io/husky-engines-case-study/sim/)** · [Simulation architecture and scenario authoring](docs/sim/README.md)

Create a local practitioner identity, choose a professional background, investigate the 12 fictional encounters and defend your decisions. The simulation uses a separate, deterministic engine and a browser-local engagement database; no server or API key is required. Work blocks, hypothetical costs, resource commitments, stakeholder dialogue and the board interruption are simulation mechanics, not new source evidence. The canonical Phase Zero register remains read-only. A completed run exports an evidence-linked report and audit trail; no actual gate is released.

## Explore the worked engagement

| Artifact | Purpose |
| --- | --- |
| [Phase Zero overview](phase-zero/README.md) | Start here: engagement decision, limitations and source baseline |
| [01 — Inception brief](phase-zero/01-inception.md) | Mandate, operating constraints, proposed mobilization and escalation |
| [02 — Methodology](phase-zero/02-methodology.md) | Reusable claim states, evidence classes and sufficiency criteria |
| [03 — Scope and boundaries](phase-zero/03-scope.md) | Ten provisional discovery boundaries and obligations screening |
| [04 — Evidence register](phase-zero/04-evidence-register.md) | Seventeen source observations and six reconciliation tasks |
| [05 — Preliminary findings](phase-zero/05-preliminary-findings.md) | Eleven bounded observations, triage and worked evidence challenges |
| [06 — Evidence requests](phase-zero/06-evidence-requests.md) | Seventeen requests with proposed owners and acceptance criteria |
| [07 — Decision gates](phase-zero/07-decision-gates.md) | Eight decision-specific release or hold criteria |
| [08 — Reusable worksheet](phase-zero/08-workbook.md) | Templates and integrity checks for another engagement |

### What this is — and isn't

- A documented methodology, machine-readable reference register and executable integrity checks, not a certified standard or an operational control-testing engine.
- An initial discovery scope, not an independently verified production architecture or an audit opinion.
- A way to preserve uncertainty without preventing proportionate safety, security or operational triage.
- A potential intake layer for evidence-driven GRC engineering: no invented infrastructure, no fabricated evidence, no unsupported claims of operating effectiveness.

## Original reference scenario

Husky Engines is the first application of the methodology, not a claim of ownership over the underlying case. The original scenario, exhibits and artwork remain unchanged; the original landing page is preserved verbatim as [README.upstream.md](README.upstream.md). The analysis references [upstream revision d022909](https://github.com/GRCEngClub/husky-engines-case-study/tree/d0229092d561dee82e7dd54b6bc8165b0b80e9c3).

| Original material | |
| --- | --- |
| [Story](case/story.md) | Business context |
| [Engagement](case/engagement.md) | Customer's requested work |
| [People](case/people.md) | Stakeholders and assertions |
| [Systems and data](case/systems-and-data.md) | Initial operating inventory |
| [Customers and vendors](case/customers-and-vendors.md) | Business relationships |
| [Terminology](case/terminology.md) | Case vocabulary |
| [Exhibits](exhibits/README.md) | Source records and worst-day scenarios |

**Original case:** [Ky Kyler](https://github.com/kkyler24), via [GRC Engineering Club](https://github.com/GRCEngClub/husky-engines-case-study).  
**Phase Zero methodology and case application:** John Flack. Independent companion; no affiliation or endorsement implied.

The upstream source has no declared reuse license at the analysis revision. This repository does not relicense upstream materials. Original Phase Zero code is MIT-licensed; original analysis and documentation are CC BY 4.0, limited to our contribution. See [licensing boundaries](phase-zero/LICENSING.md).

All scenario data and entities are fictional. No actual systems were accessed or tested. Safety and legal decisions remain with qualified authorities.

