# Centrofin Performance Tool

Release 30 December 2026 adds DYNASTY: twenty bulk carriers and two tankers. All twenty-one previous profiles and trial references are retained, including SHILLA, DRAGON, BREEZE and EXPRESS.

## Installation

Upload all files from the website ZIP to the existing GitHub repository root, including .nojekyll. Keep Pages on main / root. No build step is required.

This release also needs the separate private Firebase reference update. In project performance-tool-291b7, Firestore Database → Data → performanceToolReference → configuration, replace the complete STRING field payload with the contents of the private firebase-reference-payload.txt. Keep String type. Sign out and sign in after saving.

Keep the private package out of GitHub. Authentication, accounts, API restrictions and Firestore rules do not change. The public website package contains no protected fleet payload or imported reports.

## New vessels

| Vessel | Engine | Shop test | Sea trial |
| --- | --- | --- | --- |
| ULSAN | 6G50ME-C9.6 / HE0062 | HE0062 | HL-B82K-43 |
| PACIFIC | 6G50ME-C9.6 / HE0064 | HE0064 | HL-B82K-46 |
| EXPRESS | 6G50ME-C9.6 / HE0065 | HE0065 | HL-B82K-56 |
| SHILLA | 6G50ME-C9.6 / HE0063 | HE0063 | HL-B82K-45 |
| DRAGON | 6G50ME-C9.6 / HE0067 | HE0067, appended Shop Trial Report | HL-B82K-58 |
| BREEZE | 6G50ME-C9.6 / HE0068 | HE0068, appended Shop Trial Report | HL-B82K-59 |
| DYNASTY | 6G50ME-C9.6 / HE0066 | HE0066 | HL-B82K-57 |

Each vessel uses its own source values. All seven are rated 7490 kW / 79 rpm. Shop loads are 25, 50, 75, 84, 100 and 110%. The first 100% run is retained, consistently with the existing fleet. Measured, ISO-corrected and ISO plus reference-Pmax SFOC are separate source series. Monthly reports are not automatically corrected. DRAGON and BREEZE use the full appended ship-specific shop reports at Technical File PDF pp.134–151, rather than the partial member-engine summaries or parent-engine data.

Power–RPM uses the printed measured mean shaft-power / shaft-speed pairs. Speed–Power uses the separate corrected set averages VSC / PSC, retaining NC as source data. The cubic prediction is an estimate fitted to the respective four points. No extra trial points are invented. The monthly point uses measured rpm and labelled effective power, without deriving power from the declared load.

The engine-load overlay uses the maker's general document 199 06 11-0.1, Fig.2.03.02 (All engines), scaled to the specific shop rating. Line 4 is an approximate graphical trace; the displayed speed boundary follows the illustrative figure. It is not the approved installation envelope. No engine-load alarm, assumed heavy/light-running margin, barred-speed range or AWC envelope is generated. The legacy MC-C construction is not applied to these G engines. An installed speed ceiling requires the applicable L1/SMCR and torsional approval; no fixed 105% speed screen is enabled for these six vessels.

The supplied Excel files import directly. Further monthly reports use the same vessel recognition and analysis; no filename or fixed reporting date is required. The parser supports the explicit PACIFIC date in A19 when A20 is blank, and both numbered and direct-value cooler-water rows. It retains missing inputs and reads numbered measurements instead of stale cached means. A changed or unsupported worksheet layout produces a layout error.

## Source differences

- ULSAN: T/C 7045437 in the specification and Excel, 7045434 on detailed sheets. Per user confirmation 7045437 is retained for identity, with the disagreement recorded and no verified T/C limit.
- PACIFIC: summary 25% power is 1875.0 kW; SFOC sheet power is 1914.9 kW. Both are retained as printed. At 110%, before-cooler air is printed as 21.3°C and remains as reported. Its plausibility needs source confirmation. T/C 7045439 matches the report; the documented maximum is 21350 rpm.
- EXPRESS: declared load is 91%, MOP estimate 86%, and 6400/7490 gives 85.45%. Declared load selects the nearest shop point; measured coordinates locate the operating point. The T/C serial is absent in the report, so its maximum is not confirmed. Cooler-water readings are 33.2/41.5°C; stale cached means are not used.
- SHILLA: effective SFOC is blank and remains missing. Report C6 contains 7.49 under Layout kW; only this exact known discrepant entry uses the separate verified source rating 7490 kW for the power-load check. The original cell is retained. Future valid reported MCR values take priority. Failed cached cylinder means are recalculated from six individual readings; numeric-text drops retain the printed mmWC units.
- DRAGON: the report model field contains RPM; this exact alias is accepted only with the verified HE0067 serial. Declared load 70% is used, with MOP 75% and power-based 76.10% shown separately. Per user selection, back-pressure references use the shop summary; different detailed values remain in Basis and the audit. Blank indicated power is not filled from remarks.
- BREEZE: report C9 contains 21.35 under Max RPM. The separate documented 21350 rpm specification for matching T/C 7045443 is used; that report entry is not scaled. Declared load 59% is used, with MOP 58% and power-based 66.17% shown separately. Indicated power is below effective power in the source; entries remain unchanged. Missing filter drop and back pressure remain missing. Factory fuel index at 75% is printed 75 and remains 75.
- DYNASTY: its original Excel identifies the vessel inside H4; both this explicit inline label and normal J4 reports are accepted, while contradictory names are rejected. C6 contains a kW suffix and is read without altering the source. The operating-mode model alias requires matching HE0066 serial. The documented T/C specification is 21350 rpm, versus the report's 21550 rpm; one detailed shop sheet also disagrees on the serial. These differences remain in Basis. Per user confirmation, the factory SFOC and different summary/SFOC powers remain as printed without recalculation; at 50/75% the SFOC powers match rounded indicated powers. Corrected trial set 4 is expressly disregarded by the report and is excluded from Speed–Power points and prediction; four raw observations remain in Power–RPM.

Each new vessel has a matching documented 21350 rpm T/C maximum, enabled only while the component identity agrees. The dual 520/550°C specification and ISO-condition NOx maxima are not interpreted as unconditional monthly alarms. Private audits retain source page numbers, exact reference series, excluded second-100% runs and source SHA-256 hashes.

## Evaluation and history

Accepted means the reading meets its displayed criterion. Review basis and missing inputs do not count as alarms. Basis states document names and pages.

User-selected average monitoring remains Pmax ±5%, Pcomp ±5% directly against shop pressure, E/G at most shop +50°C, measured SFOC at most shop +5%, and scavenge pressure at least 90% of shop. Average Pi has no defined limit. These settings are monitoring criteria, not verified manufacturer tolerances or corrected contractual assessments. Cylinder thresholds for the new G engines are identified as selected monitoring criteria.

PDF, Excel and site evaluations use the same readings. Chart exports include native editable Excel charts and data. Zoom and fullscreen fallback are retained. The propulsion history overlay resets when importing a different vessel and remains optional.

Reports remain in this browser's local storage under the existing history key. Use the same domain and browser profile to retain history. Shared cloud report history has not been added. Third-party license files remain with their components. No analytics integration is initialized.
