# Exhibit B · Internal records and policies

[Exhibit index](README.md) · [People and staff statements](../case/people.md) · [Case home](../README.md)

This is what Husky pulled from its own systems and policy files for the engagement. Use it alongside staff interviews to see what the records do and don’t support.

## Records supplied for the engagement

| Record | What it shows |
| --- | --- |
| November identity report | 1,412 accounts, 861 enrolled in MFA. Email and the customer portal require it. The Fleet Operations Platform and source repository use passwords only. |
| AWS account summary | Portal account: all in-use regions have audit logging; storage encrypted by default. Main account: logging in 1 of 4 in-use regions, and 14 engineers making infrastructure changes directly in the console. Amazon S3 has encrypted new uploads by default since January 5, 2023. The account summary identifies unencrypted objects in nine of the main account’s 31 S3 buckets, all nine created before that date. Husky said it had not gone back to encrypt those older objects, and the records contain no evidence that their encryption status was reviewed. |
| Backup records | Portal: daily backups and quarterly restore tests. Fleet Operations Platform: weekly snapshots and no recorded restore test. |
| Scan records | Portal: monthly scans sent to the VA. Main account: scans run when engineering requests them. |
| Change records | Driving releases: two approvals. Firmware 4.2.1: one. Main-account infrastructure: no approval record. Portal changes: ticket and peer review. |
| Incident response records | Company plan dated February 2022, names a security lead who left in 2024, and has no recorded exercise. Portal team has its own plan and tests it annually. |
| Training records | Annual awareness training is 72% complete. The order desk and portal team have completed HIPAA training; no other group has. |
| AI records | No AI inventory. Model releases use the software two-person sign-off; no review outside engineering. Training data sources are tracked in engineering spreadsheets. No vendor contract asks about AI. |
| Vendor agreements | Stored in procurement’s shared drive. A 2023 AWS business associate agreement signed by the portal team is on file. No other business associate agreements on file. |

## Document register

| Document | Date or status |
| --- | --- |
| Information Security Policy | Updated March 2022 |
| Acceptable Use Policy | Updated June 2021 |
| Incident Response Plan | Updated February 2022 |
| Business Continuity Plan | Updated September 2021 |
| Data Retention Schedule | Updated January 2023 |
| Vendor Management Policy | Draft, 2020 |
| Safety Management System manual | Updated October 2026; reviewed quarterly |
| Driving software release procedure | Updated August 2026 |
