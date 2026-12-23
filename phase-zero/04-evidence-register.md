# 04 | Source facts, assertions, and reconciliation register

[Phase Zero home](README.md) · [Methodology](02-methodology.md)

Class N = narrative, A = assertion, S = record summary. All observations are packet-level; no P (primary evidence) or R (reperformed tests) has been acquired. IDs refer to source descriptions within the supplied files, not new evidence.

| Source ID | Source and locator | Class | Bounded observation | Limitation / request |
| --- | --- | --- | --- | --- |
| S01 | [Story](../case/story.md), two lines of business | N | 140 trucks; approximately 60 European test cars; US freight operation and international driving-system sales | Inventory and customer populations unverified; E04, E14 |
| S02 | [Engagement](../case/engagement.md), constraints | N | One hire; about $150k in tools; continuing AI development | Costed needs / actual budget approvals unknown |
| S03 | [Systems and data](../case/systems-and-data.md), inventory/records | N | Main and portal accounts, named services and offline records | No as-built service, identity or information-flow inventory; E01, E03, E10 |
| S04 | [People](../case/people.md), interviews | A | Security lead reports broad MFA; safety lead reports two approvals and tested fallback; portal lead reports meeting government requests | Definitions, exception and scope reconciliation required; E02, E04, E05, E11 |
| S05 | [Exhibit B](../exhibits/internal-records.md), identity row | S | 861 of 1,412 accounts enrolled in MFA; fleet and repository password-only according to summary | Enrolled vs enforced, service vs human, timestamp and full identity population unknown; E02 |
| S06 | Exhibit B, AWS row | S | Main account logging reported in one of four active regions; 14 engineers make direct console changes; legacy unencrypted objects reported in nine of 31 buckets | Region/service/event types, object counts, content, configuration and access unknown; E01, E03 |
| S07 | Exhibit B, backup and scan rows | S | Portal daily backups and quarterly restore tests reported; fleet weekly snapshots and no recorded restore test; different scan cadences | Recovery coverage, test success, qualifying evidence and scan scope unknown; E09, E11 |
| S08 | Exhibit B, change and IR rows | S | One firmware approval; main infrastructure changes lack approval records; company IR plan outdated and no recorded exercise | Actual approvals, exceptions, controlled populations, current roster unknown; E08, E16 |
| S09 | Exhibit B, training/AI/vendor rows | S | Reported training completion, no AI inventory, engineering spreadsheets, reported 2023 AWS BAA only | Training populations, AI usage/processing, contract scope and retention unknown; E12–E14 |
| S10 | [Exhibit A](../exhibits/partner-requests.md) | A | Investor, partner and bank requests; counsel notes jurisdictional variation | Actual executed obligations, applicability and negotiation status unknown; E11, E14–E15 |
| S11 | [Exhibit C](../exhibits/fuelpoint.md), procedure/terms | S | Installation code, tablet-based release and cards at register; limited quoted agreement terms | Current implementation, access control, payment data and full terms unknown; E15 |
| S12 | [Exhibit D](../exhibits/hot-box.md), D1–D3 and closure | S | Near-limit temperatures reported, loss of compute data, fallback braking request and modem reconnection; closure as isolated fault | Log integrity, sensor accuracy, actual deceleration, causation and closure sufficiency unverified; E04–E05 |
| S13 | Exhibit D, D4–D5 | S | Firmware 4.2.1 changed perception thermal limit; one approval; changed material in lot 24-17; reported in 38 trucks | Affected unit overlap/configuration and impact not established; E04, E06 |
| S14 | Exhibit D, D6–D8 | S | Track stop test at 35 mph; highway-speed test planned in summary; shared enclosure and rail via isolator; supplier terms excerpt | Independence, coverage, test criteria, actual hazard and root cause unknown; E05–E06 |
| S15 | [Exhibit E](../exhibits/regional-blackout.md), E1–E2 | S | Both SIMs issued by Liberty; service credit and exclusions reported | Shared last-mile/upstream infrastructure and contract scope unknown; E07 |
| S16 | Exhibit E, E3 | S | 62 confirmed, 21 unconfirmed, 57 not started in rollout record (140 total) | Pending is not necessarily installed or failed; E08 |
| S17 | Exhibit E, E4–E5 | S | One local logger peak exceeds stated 8°C threshold; no alert during dashboard gap; loss procedure terse | Excursion duration, specimen acceptance, local alerting and disposition unknown; E09–E10, E16 |

## Reconciliation tasks

| ID | Assertion vs. record | Assessment | Resolution |
| --- | --- | --- | --- |
| A01 | S04 broad MFA vs. S05 enrollment and password-only systems | Tension: same population and scope not established | E02: authoritative accounts, authentication policies/exceptions and sign-in proof |
| A02 | S04 two release approvals vs. S08/S13 one firmware approval | Tension: driving software procedure may not cover supplier firmware | E04/E08: approved scope, firmware policy, release records and exception authority |
| A03 | S04 fallback tested vs. S14 planned highway-speed test | Partial support for one track test; insufficient for general highway fallback effectiveness | E05: test protocols, coverage, acceptance and evidence |
| A04 | S04 government requirements met vs. S07 monthly scans and limited evidence | A scan/report claim is not proof of all obligations | E11: agreement and assurance boundaries, findings and follow-up |
| A05 | S12 closure as isolated fault vs. S13–S14 shared dependencies and batch exposure | Causation unresolved; safety review justified | E04–E06: engineering evidence, affected-unit register and accepted closure |
| A06 | S15 dual SIM design vs. outage in Exhibit E | Two SIMs do not alone establish independent carrier resilience | E07: failure-domain map and test evidence |

No reconciliation has been completed. Where record scope is unclear, do not convert tension into a definitive contradiction.
