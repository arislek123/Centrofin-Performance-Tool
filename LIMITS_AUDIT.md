# Engine limits audit

27 December 2026. Scope: all configured parameters, both T/C units where present, and cylinder deviations in the five configured MAN families: S70MC, S50MC-C, S70MC-C, S50ME-B9.3 and S60ME-C. The private fleet references remain outside this public package.

## Findings and active rules

Accepted / Out of limit evaluates the displayed criterion. Ref. marks an approximate reference screen; its result does not verify installed alarms, matching operating conditions or manufacturer compliance. The original documented-basis result is retained in the Excel export. The legacy reference screen uses the nearest recorded load point without interpolation. The new selected monitoring comparisons require separately entered, verified comparable values; nearest-load raw shop points are not substituted for them.

| Parameter | Audited treatment |
| --- | --- |
| Mean Pi versus shop test | Review basis; ±0.5 bar is a cylinder-balancing criterion. |
| Mean Pmax | Selected ±5% monitoring against corrected reference at matching Pi/mode. Missing basis: Review basis. |
| Mean Pcomp | Selected ±5% monitoring on absolute Pcomp/Pscav ratios; comparable clean reference at matching load/mode required. |
| Mean exhaust temperature | Selected +50°C upper monitoring deviation against corrected reference at matching load/mode; separate from cylinder ±50°C. |
| Cylinder Pi | ±0.5 bar from cylinder mean, operating guidance. |
| Cylinder Pmax | ±3 bar from cylinder mean, operating guidance. |
| Cylinder Pcomp | ±3 bar from mean, training guidance; not an installed alarm. |
| Cylinder exhaust temperature | User-selected ±50°C monitoring tolerance, not certification of installed alarm logic. |
| Cylinder pump index | User-selected ±3 in reported units; not a MAN universal tolerance. |
| Pressure rise | Each cylinder checked. MC/MC-C: 35 bar; ME-B: 40 bar guidance. ME-C: compare both published 35/40 bar maxima; an intermediate result requires the installed limit. No universal 20 bar minimum. |
| Scavenge temperature | Documented vessel alarm takes precedence. Otherwise compare both 55°C manual and 65°C ambient-paper references; an intermediate result requires the installed setting. |
| Filter pressure drop | Shop +50% reference screen. Published cleaning criterion uses matching scavenge pressure and reaches its threshold at 150%. |
| Cooler pressure drop | Shop +50% reference screen; manufacturer diagnosis uses matching scavenge pressure and clean reference. |
| Cooler approach / air outlet | Screen Air out minus CW in against reference approach +50%; documented diagnosis requires matching operating basis. |
| Cooler water outlet | Evaluate CW out minus CW in; a changed inlet temperature is not itself cooler deterioration. |
| Mean fuel index | Shop +10% reference screen. Published maintenance diagnosis requires matching Pi, index scale and fuel properties; this is not a universal ECU alarm. |
| Scavenge pressure | Selected monitoring minimum: 90% of corrected reference (−10%) at matching load/mode; no upper percentage limit. |
| Exhaust back pressure | <350 mmWC SMCR reference screen; 300 mmWC is design margin. A part-load reading does not establish SMCR compliance. |
| Engine speed | Approved ceiling used when documented; otherwise explicitly labelled 105% shop-test rated-speed reference. No approved torque/power-envelope verdict is inferred. |
| System oil pressure | Family-specific normal-range screen. Manufacturer application requires MCR, oil arrangement and gauge location; installed alarms are not inferred. |
| System oil inlet temperature | Normal 40–47°C inlet-reference screen. Installed alarm and measuring-basis verification remain separate. |
| Cooler-water inlet | 36°C FW / 32°C SW design-reference screen. Unknown circuit remains Review basis between the two maxima. |
| Air before filters | 45°C tropical design-reference screen, with explicit reference status. |
| SFOC | Selected monitoring: corrected measured/reference ≤+5% at matching load/mode and ISO/LCV basis. Verified contractual guarantee assessments are retained separately with their applicable tolerance. |
| T/C speed | Documented component maximum required. Supplied source maxima retained. |
| Turbine inlet temperature | Component continuous-temperature limit required. |
| Turbine outlet temperature | Applicable installed limit required; generic normal values are not substituted for it. |
| Compressor outlet temperature | Operating-point dependent; no applicable fixed limit verified. |
| Exhaust receiver pressure | Load and gauge/absolute basis matter; no blanket limit assigned. |
| T/C oil pressure | Independent inlet reading and oil-system arrangement required; duplicate system-oil mapping does not identify a separate T/C reading. |
| Barometric pressure | Ambient/reference input; no engine acceptance tolerance assigned. |

## Family-specific normal oil-pressure references

These are normal-service guidance at MCR, not low-pressure alarm values.

| Family | Inlet pressure, bar | Reference |
| --- | --- | --- |
| S50MC-C | 2.0–2.3 | MC/MC-C Volume I, 701-02 ed.0009, pp.3–4/17 |
| S70MC | 2.1–2.4 | Same book and section |
| S70MC-C | 2.2–2.5 | Same book and section |
| S50ME-B | 1.8–2.4 | ME-B Instructions, 7045-0100-0007, pp.1–3/13 |
| S60ME-C | 2.1–2.4 | ME Volume I, 701-02 ed.0010, pp.1,3–4/19 |

## Bibliography

- MAN B&W, *Volume I – Operation, 50–108MC/MC-C*: Guidance Value Automation, 701-02 ed.0009; Evaluation of Records, 706-02 ed.0002.
- MAN B&W, *Volume I – Operation, 50–108ME*: 701-02 ed.0010; 706-02 ed.0001.
- MAN B&W, *MC-C Volume I – Operation*: 706-02 ed.0005, p.3/11, distinguishes MC/MC-C and ME/ME-C pressure-rise guidance.
- MAN B&W, *ME-B Instructions for Main Engines*: Evaluation of Records, 6345-0310-0002; Guidance Value Automation, 7045-0100-0007.
- MAN Diesel & Turbo, *Engine Performance*, 7 June 2018, slide 48: balancing guidance.
- MAN B&W, *S50ME-B9.3-TII Project Guide*: 2.04 p.2/9; 2.08 p.1/2; 8.05 p.1/5; 11.03 p.2/3; 12.04 p.1/1; 15.05 p.1/3. Cross-family use is limited to chapters explicitly naming that scope.
- MAN Energy Solutions, *Influence of ambient temperature conditions* (2024), p.19.

The applicable vessel manuals, approved diagrams, alarm schedules and contractual documents take precedence over general books. Public copies establish published guidance; they do not prove the installed configuration. Unavailable criteria and unresolved applicability are labelled Review basis. Approximate reference screens remain explicitly labelled Ref. and retain the documented-basis result separately. No automatic ISO correction, reference interpolation or shared report storage was added.

## Selected monitoring inputs and outcomes

The five new numerical criteria were selected for platform monitoring; their source is Performance Tool — selected monitoring criteria, 27 December 2026. They are not represented as MAN recommendations, installed alarms, or contractual limits. A comparison source and per-parameter confirmation are required. No confirmation is inferred from old saved reference flags.

Pmax compares corrected pressures only at matching Pi. Pcomp compares Kc = (Pcomp gauge + barometric)/(Pscav gauge + barometric) using the separately entered measured and clean-reference pressures; barometric inputs are bar absolute. E/G, SFOC, Pcomp and Pscav reference loads must match the declared report load. Comparable engine mode is explicitly confirmed. The existing cylinder balance checks remain independent.

Within-boundary results, including exactly ±5%, +50°C and −10%, are Accepted. A selected-criterion exceedance is Out of monitoring limit; Review basis has no alarm. Raw measurements, nearest shop values and their raw differences are retained. The evaluated comparison values, relative deviation and source are exported separately to Excel. Monitoring inputs stay with each report in the existing browser-local history. No private fleet data, source values or Firebase access settings changed.
