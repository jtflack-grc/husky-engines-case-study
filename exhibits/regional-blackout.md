# Exhibit E · The Regional Blackout

[Exhibit index](README.md) · [Your engagement](../case/engagement.md) · [Case home](../README.md)

Liberty Wireless went down across Ohio and New York on April 9 from 10:42 a.m. to 4:49 p.m. Eastern. The trucks kept driving; dots on the affected map stopped updating. Husky had begun rolling out driving software release 8.14 that morning. Two trucks carrying specimens for Northeast Health Partners were out of contact throughout the outage.

Marcus wants to know how Husky would handle a two-day outage or an outage that happened alongside another failure. In his view, even a five-minute gap is unacceptable with a driverless truck on the road and no signal to headquarters.

## E1 · Carrier service agreement

Availability target: 99.5% per month. Missing the target yields a credit of 5% of the monthly fee. Upstream provider outages are excluded from availability calculations. Liability for a service interruption is limited to the credit.

## E2 · Truck connectivity setup

Each truck has a primary SIM and a backup SIM. Both are issued by Liberty Wireless.

## E3 · Release 8.14 rollout log (April 9)

| Status | Trucks |
| --- | ---: |
| Installed and confirmed | 62 |
| Pending, no confirmation received | 21 |
| Not started | 57 |

## E4 · Cold-chain record

Each shipment’s logger records locally and reports to a dashboard when connected. Both trucks had a dashboard gap from 10:42 a.m. to 4:49 p.m. The alert threshold was 8 °C; no alert was sent during the gap. After reconnection, one logger showed a peak of 6.8 °C and the other 9.1 °C.

## E5 · Support line summary

Between 10:55 a.m. and 12:40 p.m. support took 14 calls: 9 customers, 3 truck stop attendants, and 2 Husky employees. The operations floor’s written “loss of connectivity” procedure is one paragraph long.
