# Centrofin Performance Tool

Release 29 December 2026 adds ULSAN, PACIFIC and EXPRESS: sixteen bulk carriers and two tankers. All fifteen previous profiles and trial references are retained.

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

Each vessel uses its own source values. All three are rated 7490 kW / 79 rpm. Shop loads are 25, 50, 75, 84, 100 and 110%. The first 100% run is retained, consistently with the existing fleet. Measured, ISO-corrected and ISO plus reference-Pmax SFOC are separate source series. Monthly reports are not automatically corrected.

Power–RPM uses the printed measured mean shaft-power / shaft-speed pairs. Speed–Power uses the separate corrected set averages VSC / PSC, retaining NC as source data. The cubic prediction is an estimate fitted to the respective four points. No extra trial points are invented. The monthly point uses measured rpm and labelled effective power, without deriving power from the declared load.

The engine-load overlay uses the maker's general document 199 06 11-0.1, Fig.2.03.02 (All engines), scaled to the specific shop rating. Line 4 is an approximate graphical trace; the displayed speed boundary follows the illustrative figure. It is not the approved installation envelope. No engine-load alarm, assumed heavy/light-running margin, barred-speed range or AWC envelope is generated. The legacy MC-C construction is not applied to these G engines. An installed speed ceiling requires the applicable L1/SMCR and torsional approval; no fixed 105% speed screen is enabled for these three vessels.

The supplied Excel files import directly. Further monthly reports use the same vessel recognition and analysis; no filename or fixed reporting date is required. The parser supports the explicit PACIFIC date in A19 when A20 is blank, and both numbered and direct-value cooler-water rows. It retains missing inputs and reads numbered measurements instead of stale cached means. A changed or unsupported worksheet layout produces a layout error.

## Source differences

- ULSAN: T/C 7045437 in the specification and Excel, 7045434 on detailed sheets. Per user confirmation 7045437 is retained for identity, with the disagreement recorded and no verified T/C limit.
- PACIFIC: summary 25% power is 1875.0 kW; SFOC sheet power is 1914.9 kW. Both are retained as printed. At 110%, before-cooler air is printed as 21.3°C and remains as reported. Its plausibility needs source confirmation. T/C 7045439 matches the report; the documented maximum is 21350 rpm.
- EXPRESS: declared load is 91%, MOP estimate 86%, and 6400/7490 gives 85.45%. Declared load selects the nearest shop point; measured coordinates locate the operating point. The T/C serial is absent in the report, so its maximum is not confirmed. Cooler-water readings are 33.2/41.5°C; stale cached means are not used.

## Evaluation and history

Accepted means the reading meets its displayed criterion. Review basis and missing inputs do not count as alarms. Basis states document names and pages.

User-selected average monitoring remains Pmax ±5%, Pcomp ±5% directly against shop pressure, E/G at most shop +50°C, measured SFOC at most shop +5%, and scavenge pressure at least 90% of shop. Average Pi has no defined limit. These settings are monitoring criteria, not verified manufacturer tolerances or corrected contractual assessments. Cylinder thresholds for the new G engines are identified as selected monitoring criteria.

PDF, Excel and site evaluations use the same readings. Chart exports include native editable Excel charts and data. Zoom and fullscreen fallback are retained. The propulsion history overlay resets when importing a different vessel and remains optional.

Reports remain in this browser's local storage under the existing history key. Use the same domain and browser profile to retain history. Shared cloud report history has not been added. Third-party license files remain with their components. No analytics integration is initialized.
