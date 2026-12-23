# 08 | Reusable Phase Zero worksheet

[Phase Zero home](README.md)

Copy these tables for another engagement. Keep source facts immutable; record corrections as new versioned entries. All blank rows are templates, not evidence. A data-driven implementation may store the same records as CSV/JSON, with stable identifiers and referential checks.

## Decision mandate

| Decision ID | Decision sought | Requestor / authority | Scope hypothesis | Consequence of error | Deadline | Status |
| --- | --- | --- | --- | --- | --- | --- |
| DEC-001 | | | | | | Proposed |

## Boundary register

| Boundary ID | Service / asset / entity | Owner | Included interfaces | Excluded interfaces and rationale | Data / identities / dependencies | Validation source IDs | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B-001 | | | | | | | Proposed |

## Evidence record

| Source ID | Source URI/path and version | Class | Source owner | Acquired/as-of timestamp | Population / scope / filters | Integrity / custodian | Observation | Limitations |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| S-001 | | | | | | | | |

## Claim and reconciliation record

| Claim ID | Bounded statement | Assertion owner | State | Supporting sources | Conflicting sources | Interpretation / unresolved question | Resolution request IDs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A-001 | | | Unknown | | | | |

## Issue/triage record

| Issue ID | Observation / hypothesis | Boundary and sources | Potential consequence | Urgency rationale | Proposed action and authority | Evidence of closure |
| --- | --- | --- | --- | --- | --- | --- |
| F-001 | | | | | | |

## Evidence request

| Request ID | Responsible owner | Request / minimum necessary fields | Purpose and decision ID | Acceptance criteria | Secure delivery / restrictions | Due | State |
| --- | --- | --- | --- | --- | --- | --- | --- |
| E-001 | | | | | | | Outstanding |

## Decision gate

| Gate ID | Decision ID / scope | Required request IDs | Actual supporting source IDs | Owner / approval timestamp | Release conditions | Disposition | Review trigger |
| --- | --- | --- | --- | --- | --- | --- | --- |
| G-001 | | | | | | Held | |

## Integrity checks for an eventual automated workflow

- Source IDs unique; referenced sources and requests must exist.
- Claims labeled verified require primary evidence and a documented procedure, including test population or justified sample. A packet summary alone cannot satisfy verification.
- Every gate has a named accountable authority, decision, scope, criteria and evidence references.
- A released gate must contain an approval record and evidence satisfying its acceptance criteria; conditional releases need explicit restrictions, owner and expiry/review.
- Every unverified or conflicted claim used in a decision has a resolution request or justified disposition; do not silently turn unknown into pass.
- Retain superseded evidence versions and rationale; identify impacted gates when a source changes.
- Safety/legal decisions require qualified authority regardless of any automated readiness result.

These are proposed invariants, not an implemented or tested automation engine.
