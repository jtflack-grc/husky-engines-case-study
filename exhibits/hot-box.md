# Exhibit D · The Hot Box

[Exhibit index](README.md) · [Your engagement](../case/engagement.md) · [Case home](../README.md)

A prospective partner asks what Husky would do if a truck’s computer failed at highway speed. On August 18, during a validation drive on a closed Texas course, a truck traveling at about 60 mph stopped sending live updates. It slowed over about 40 seconds and stopped partly across the lane. No one was hurt. The September 2 internal report closed the event as “Isolated hardware fault. No further action.”

Marcus wants to know what Husky would do if this happened on a public highway with traffic.

## D1 · Last telemetry (August 18, Central)

| Time | Compute unit | Enclosure | Fan | Speed |
| --- | --- | --- | --- | --- |
| 14:06:42 | 89 °C | 62 °C | 100% | 61 mph |
| 14:06:52 | 91 °C | 63 °C | 100% | 61 mph |
| 14:07:02 | 93 °C | 63 °C | 100% | 61 mph |
| 14:07:12 | No data | No data | No data | No data |

## D2 · Event recorder and fallback log

- 14:07:02.4: Last record from the compute unit.
- 14:07:03: Fallback logs “main unit silent, watchdog timeout.”
- 14:07:03–14:07:43: Fallback requests braking at 0.25 g; lane position unknown without perception input.
- 14:07:43: Speed 0 mph.

## D3 · Carrier connection log

Liberty Wireless records a tower handoff at 14:07:09 and modem re-registration at 14:07:12. The modem stayed connected for the next 11 minutes.

## D4 · Firmware release 4.2.1

Merlion pushed the release August 16 and Husky Engineering installed it. The release notes say it raised the perception module’s thermal limit for hot conditions. One engineering lead approved the change. The perception regression suite passed.

## D5 · Supplier specification and lot record

Merlion’s M-700 specification lists an enclosure ambient range of −20 to 65 °C and a compute junction limit of 95 °C. Thermal throttling began at 85 °C in version 4.1 and earlier. Lot 24-17 used a changed thermal interface material supplier. Merlion reports completing internal qualification. Units from that lot are in 38 of 140 trucks.

## D6 · Fallback test summary

A closed-track controlled stop at 35 mph, dry road, and 21 °C took 61 meters. A highway-speed test is listed as “planned.”

## D7 · Vehicle architecture sheet, version 3

The fallback unit shares an enclosure with the main compute unit and is powered from the compute unit’s supply rail through an isolator.

## D8 · Merlion supply agreement

Parts-only warranty of 24 months. Total liability limited to fees paid in the preceding 12 months. Merlion will report safety-relevant defects it determines exist. Root-cause reports on returns are at its discretion. Merlion delivers firmware and Husky validates installation.
