# 05 | Preliminary observations and triage

[Phase Zero home](README.md) · [Source register](04-evidence-register.md)

These are decision-oriented issues, not audited findings or a quantified risk ranking. "Immediate" means route to the appropriate accountable owner now; technical fixes and business restrictions require authorized evaluation. No claim of a successful remediation is made.

| ID | Observation / potential consequence | Packet basis and confidence | Proposed action / proof of closure | Priority |
| --- | --- | --- | --- | --- |
| F01 | Thermal/compute incident warrants renewed review; failure may be systemic rather than isolated | S12–S14, A05; reported event, root cause unknown | Preserve affected logs and components; qualified hazard review, affected inventory, approved investigation closure including contrary evidence | Immediate safety escalation |
| F02 | Fallback independence and highway behavior are not established | S12, S14, A03; documented shared dependencies; actual failure modes unknown | Safety engineering reviews enclosure/power/sensing dependencies and test coverage, including realistic approved scenarios; signed safety disposition | Immediate safety escalation |
| F03 | Firmware change approval and potential lot exposure require reconciliation | S08, S13; one approval and lot record reported | Check policy coverage, approvals, signed release provenance, unit/version/lot match, safety-approved disposition | Immediate safety escalation |
| F04 | Common provider dependency exposed telemetry continuity; alternate SIM is not proof of independent service | S15; reported configuration and outage | Map carrier and upstream failure domains; exercise approved loss-of-connectivity workflow; verify recovery/reconciliation | Near-term resilience |
| F05 | Unconfirmed rollout and cold-chain excursion need separate resolution | S16–S17; reported states and peak, unknown duration/disposition | Reconcile device software state against authoritative platform records; route shipment excursion to qualified customer/quality owner; document disposition | Immediate operational triage |
| F06 | MFA and password-only flows present potential unauthorized access exposure | S05, A01; summary-level | Enumerate identities, verify enforcement and exceptions; prioritize privileged and exposed flows under change control; demonstrate policy and representative sign-in evidence | Near-term security |
| F07 | Main cloud logging and legacy object encryption gaps warrant validation | S06; reported configuration and objects | Obtain inventories and policy targets; reconcile logging coverage, object-level encryption, classification and permissions; test approved remediation | Near-term security |
| F08 | Main cloud change and restoration assurances are incomplete | S07–S08; missing approval/restoration records | Match changes to tickets/approvals; map critical dependencies and run authorized restore exercises with measured RTO/RPO results | Near-term resilience |
| F09 | Incident and AI governance evidence insufficient to support broad assurance claims | S08–S09 | Validate owner/contacts, exercises, model/tool inventory and approval/data flows; agree targeted control criteria | Discovery |
| F10 | Fuel-card/custody and third-party assurance boundaries unclear | S10–S11 | Identify payment roles, card data and custody/authorization evidence; reconcile full terms with actual processes | Discovery |
| F11 | Portal isolation and government/healthcare obligations not established | S03, S07, S09–S10, A04 | Map trust/flow boundaries and contracts; determine scope with counsel and responsible assessor; test controls against agreed scope | Discovery |

## Worked challenge: braking evidence

D2 reports a braking request of 0.25 g and a stop around 40 seconds after watchdog timeout; D1 reports approximately 61 mph. A deliberately simplified constant-achieved-deceleration calculation (61 mph × 0.44704 m/s per mph / (0.25 × 9.81 m/s²)) gives about 11 seconds. The record describes a **request**, not a measurement of achieved acceleration. The calculation is not a vehicle dynamics simulation, stopping-distance estimate, failure diagnosis or operating instruction. It identifies a question: what actual actuator, speed, acceleration, perception and environment records explain the interval? E05 seeks those records and an engineering explanation.

## Worked challenge: deployment state

E3 totals 140 vehicles. 62/140 = 44.3% confirmed, 21/140 = 15.0% unconfirmed, and 57/140 = 40.7% not started according to that snapshot. Do not count the 21 as either successfully updated or failed. Reconcile authoritative device state, acknowledgement/retry semantics and desired vs actual versions before release or rollback decisions (E08).

## Worked challenge: identity and encryption

861/1,412 ≈ 61.0% reported enrolled; 551 accounts are not reported enrolled in that summary. Enrollment itself does not establish enforcement, and the denominator's human/non-human composition is unknown. Nine of 31 buckets reportedly contain unencrypted legacy objects; this is not an object-level encryption rate and does not establish exposure of regulated data. Obtain resource and authentication evidence before specifying a defensible population-level control.
