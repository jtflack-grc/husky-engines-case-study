# 02 | Evidence-readiness methodology

[Phase Zero home](README.md)

Phase Zero converts an incomplete engagement into a defensible set of bounded decisions. It is not a maturity score, a framework certification or a universal standard.

## Workflow

1. **Decision first.** Identify the specific action, assessment or statement being requested, the intended recipient, consequence of error and accountable authority.
2. **Scope hypotheses.** Map services, assets, information, identities, trust interfaces, geographic/legal entities, outsourced dependencies and lifecycle stages. Mark boundaries as proposed, verified or unresolved. Do not treat a system name as a boundary.
3. **Register sources.** Capture stable source reference/version, owner, date, population/time window, acquisition method and limitations; distinguish case narrative, management testimony, record summaries and primary artifacts.
4. **Separate observation from inference.** Record what is evidenced, what is claimed and what must be established. Contradictory evidence is a reconciliation task, not a license to select the convenient record.
5. **Triage consequences.** Escalate credible time-sensitive safety, security, privacy and contractual concerns without claiming a definitive root cause. Record owner, time sensitivity, interim disposition and confirmation needed.
6. **Request discriminating evidence.** Ask for the smallest useful artifacts that could change the decision. Define acceptance criteria, coverage and secure acquisition.
7. **Apply a decision gate.** An owner either releases a specified decision, releases it with bounded conditions, holds it, or refers it to another qualified authority. Revisit when source evidence changes.

## Evidence classes and claim states

| Class | Meaning |
| --- | --- |
| N | Narrative or engagement constraint: establishes the fictional scenario, not operational verification |
| A | Assertion: statement by owner, management, vendor or stakeholder |
| S | Summary: case-provided extract or aggregation of records; scope and integrity not independently verified |
| P | Primary artifact: original export, observation or log with documented lineage; none acquired in this engagement |
| R | Reperformed test: independently executed, documented test over a defined population or justified sample; none performed |

| Claim state | Treatment |
| --- | --- |
| Reported | State explicitly who/what reports it; avoid extending the claim to unobserved population |
| Supported at packet level | A second supplied record supports a bounded observation; not an audit opinion |
| Contradicted / tension | Conflicting assertions or records require reconciliation; inspect definitions, timing and populations |
| Hypothesis | Plausible interpretation requiring testing, not an established condition or root cause |
| Unknown | Evidence is absent, insufficient or outside scope; not a pass or fail |
| Verified | Primary artifacts and sufficient independent procedures support a stated claim within a defined boundary; unavailable in current packet |

## Decision-specific sufficiency

| Decision | Minimum basis |
| --- | --- |
| Open an investigation | Credible signal and plausible consequence; identify authority |
| Approve scope | Owner-validated inventory, relevant interfaces and explicit exclusions; unresolved dependencies documented |
| Determine obligation | Actual triggering activities/data/entities, contract text, jurisdiction and qualified interpretation |
| Design a test | Defined population, criterion, expected behavior, data format/collection method and exceptions |
| Claim effectiveness | Design criteria plus sufficient, reproducible operating evidence over a defined time period; exceptions evaluated |
| Approve a remediation | Validated problem and dependency baseline, change authority, impact analysis, rollback and acceptance criteria |
| Quantify loss or commit resources | Defined scenario, exposure and cost inputs with provenance, uncertainty and decision sensitivity |

Sufficiency is not a single percentage. Evaluate relevance, authenticity, completeness, recency, representativeness and reproducibility against the specific claim. An absence of evidence can justify a follow-up, but does not alone establish a failed control. Never average an unresolved safety-critical dependency away.

## Evidence-handling protocol (proposed)

Acquire via authorized read-only access or owner-generated exports. Capture acquisition timestamp/timezone, source identity, scope/filter, tool/version, record count, checksum when practical, custodian and redaction status. Reconcile counts against the authoritative population, preserve originals under appropriate access controls, and work on sanitized copies. For sensitive shipment, candidate, video, vulnerability or contractual material, minimize fields, request masked samples first, and keep real artifacts out of public repositories. For incidents, preserve integrity and chain of custody with the appropriate incident lead. No raw personal or confidential records are needed for this fictional public demonstration.

## Exit principle

A gate can release one workstream while another remains blocked. Treat a conditional release as limited to the named decision and restrictions, not as evidence of overall compliance. Escalation may be warranted before the gate closes.
