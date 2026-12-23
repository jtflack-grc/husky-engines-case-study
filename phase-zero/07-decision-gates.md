# 07 | Decision release and hold register

[Phase Zero home](README.md) · [Requests](06-evidence-requests.md)

Each gate applies to a decision, not the entire organization. Current status reflects supplied case material only. Owners are proposed; qualified company authorities must accept them. A gate can be split for a bounded decision with documented exceptions.

| Gate | Decision | Proposed approver | Required evidence / acceptance rule | Current disposition |
| --- | --- | --- | --- | --- |
| G00 | Open discovery and urgent triage | Marcus; qualified safety/operational owners for their own decisions | Packet observations S01–S17 justify requesting evidence and reviewing F01–F08. Sponsor approves channels, owners, safe access and authority. | Recommend release of discovery; sponsor approval not evidenced |
| G01 | Approve service and data scope | System and data owners with engagement lead | E01–E03, E10, E13: authoritative populations and interfaces mapped; data/trust/identity dependencies and exclusions owner-reviewed; unresolved dependencies recorded, limited scope where necessary | Hold final boundary; provisional discovery scope only |
| G02 | Accept safety investigation disposition or approve safety-critical change | Priya / qualified engineering and applicable authority | E04–E06, E08: affected fleet population, causal investigation, hazard analysis, approved test criteria and results, interim/final operating disposition; assurance team does not certify vehicle safety | Escalate now; hold final acceptance |
| G03 | Assert specific regulatory/contractual obligations | Counsel and contract/data owners | E06, E10–E15 as applicable: binding terms, activities, data roles, jurisdictions, legal entities and interpretation; track prospective requirements separately | Hold blanket compliance claims; request evidence |
| G04 | Design/execute control test and claim result | Relevant control owner and independent testing lead | G01/G03 for relevant scope; E01–E03, E08, E11, E13/E15 as applicable: defined criteria/population/access, documented sampling or coverage; effectiveness requires independent test evidence in defined period | Test design may proceed conditionally; operating-effectiveness claims held |
| G05 | Approve resilience/recovery/IR change or exercise | Fleet, service owners, safety and incident lead as applicable | E04, E07–E09, E16: owner-approved scenario, dependencies, objectives, safe test plan, rollback/containment and measured results or documented limitations | Plan and preserve evidence now; hold production change and recovery claims |
| G06 | Allocate one hire / commit tool spend | Marcus / finance | E14, E17 plus relevant problem evidence: gap coverage, option comparison including existing capabilities, costs, operations and staffing; owner and acceptance test assigned | Hold final procurement/hire recommendation |
| G07 | Publish quantified scenario loss estimate or residual risk | Risk owner / analyst / finance | E17 plus scoped scenario and applicable gates: exposure, frequency/severity inputs, time horizon, uncertainty, assumptions, sensitivity and approval | Hold decision-grade quantification; scenario identification only |

## Gate record to complete when evidence arrives

Record gate ID, exact decision and scope, evidence IDs/versions, owner, status (released / conditional / held / referred), conditions, rationale, explicit exclusions, approval date and review/reopen trigger. Conditions need a named owner and time limit; a missing approver means no approval. A safety or legal decision must be referred to competent authorities, even when information appears complete.

## Reopen triggers

Reopen affected decisions on contradictory evidence, new data flows or contracts, changed architecture/model/firmware, changed fleet/identity population, incident, failed test, expiring assurance evidence, or an unfulfilled conditional-release obligation. No single approval silently propagates to other scopes or assertions.
