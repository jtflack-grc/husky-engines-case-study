# 03 | Proposed discovery scope and boundaries

[Phase Zero home](README.md) · [Requests](06-evidence-requests.md)

Discovery scope is broader than any eventual audit or authorization boundary. An item being investigated does not imply that a particular regulation applies. No boundaries below are independently verified.

| ID | Candidate boundary / service | Known from case | Unresolved interfaces | Request |
| --- | --- | --- | --- | --- |
| B01 | Vehicle compute, fallback, firmware | Husky driving software; Merlion hardware and firmware | Power/thermal isolation, sensing dependencies, safety authority, operational design domain, version/lot population | E04–E06 |
| B02 | Fleet Operations / main AWS | Telemetry ingestion, operations visibility; operators do not remotely drive | Cloud resources, network/identity, local vehicle autonomy, messaging, deployment, backup dependencies | E01–E03, E07–E09 |
| B03 | Government & healthcare portal / separate AWS account | Order and delivery records, separate team | Account organization, federation, role trust, data paths, logging, backup keys, third-party assessment coverage | E01–E03, E09–E12 |
| B04 | AI training, model and release lifecycle | Road recordings, labeling, maps, model training, fortnightly driving releases | Data lineage/rights, supplier AI, registry, release artifacts, firmware/model dependencies, deployment and rollback | E04, E08, E13 |
| B05 | Corporate IT and build pipeline | Email, SSO, devices, repository, build | Human/service identities, service principals, repository protections, artifact signing and production trust | E02, E03, E08 |
| B06 | Shipping / paper / tablet / scan | Patient-linked references, order and handover records, chain of custody, repatriation records | Physical custody, identifiers/linkability, local storage, retention, portal/main-account paths, recipients | E10–E12 |
| B07 | Driver/candidate data and cameras | Roadwise operations and cab footage | Employer/data roles, purpose, notice, geography, access, retention, automated screening and scores | E10, E13, E14 |
| B08 | Fuel cards and FuelPoint release | Bank-issued cards, site register and manual procedure | Card data flow, payment role, access and release authorization, agreement/attestation scope | E14–E15 |
| B09 | Carriers, suppliers and fleet customers | Multiple providers across geographies; US SIMs share Liberty | Actual upstream failure domains, incident notices, supplier access, outsourced responsibilities and commercial commitments | E06, E07, E14 |
| B10 | External tools and internal AI use | Coding assistant and support chatbot | Tenant/configuration, retention/training use, allowed data, approved users and controls | E13 |

Source baseline: [systems inventory](../case/systems-and-data.md), [business story](../case/story.md), [customers and vendors](../case/customers-and-vendors.md), [Exhibit B](../exhibits/internal-records.md), [Exhibits C–E](../exhibits/README.md).

## Cloud hypothesis — do not promote to as-built

The supplied inventory describes a main AWS account and a separate portal account. It places Fleet Operations and model training in the main account, and government/healthcare orders in the portal. It does not establish the existence or absence of cross-account roles, shared network services, organization membership, common identity provider, CI/CD trust, keys, backup locations or logging sinks.

Discovery must establish these relationships, including service accounts and third-party access. Account separation is evidence of an administrative grouping, not proof of segregation. Test scope must follow actual dependencies and sensitive data, not just an account label.

## Obligation screening — not a legal determination

| Trigger / request source | Category to investigate | Evidence and decision needed |
| --- | --- | --- |
| VA and healthcare shipments; reported AWS BAA | Potential legal and executed customer/BA obligations | E10–E12: signed terms, data roles/flows including offline copies, applicable clauses; counsel |
| Government contracts and monthly scans | Existing contractual or authorization conditions (unknown) | E11: clauses, authorization/system boundaries, information categories, assessor scope |
| Hanbit request for SOX and independent safety/AI assurance | Prospective commercial demand; statutory trigger not established | E14: exact requested scope, legal entity/issuer status, terms; counsel/commercial owner |
| Rheinbrücke's European assurance request; Albion's SOC 2 and UK documentation request | Prospective assurance demand, potentially separate from law | E14: specific deliverable/assurance scope and negotiation status; evaluate separately from legal applicability |
| Fuel-card bank PCI request | Commercial/card-program requirement with unresolved payment roles | E15: card-data handling, payment relationship, agreement and actual expected evidence |
| Cross-border vehicle sales, footage, candidate and customer data | Potential privacy and AI / vehicle obligations across applicable jurisdictions | E10, E13–E14: entities, roles, locations, purposes, transfers, model/tool uses and qualified review |
| Hot Box and blackout partner asks | Prospective contract demands plus distinct safety/continuity concerns | E04–E09, E14: actual requirements, independently of partner requests |

Do not infer applicability of HIPAA, CCPA, PIPEDA, POPIA, SOX, European AI/vehicle rules or any other regime merely from a geographic reference or stakeholder email. Do not infer non-applicability either. The case mentions these topics but does not supply the full legal and contractual triggering facts.

## Explicit current exclusions

Production access or changes, final audit/authorization scope, legal conclusions, vehicle certification/recall decisions, formal risk quantification, vendor selection and proof of operating effectiveness remain outside Phase Zero. Discovery of evidence needed for those decisions remains in scope.
