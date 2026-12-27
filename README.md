# Centrofin Performance Tool

Static website for GitHub Pages. Extract the website ZIP and upload all included files directly to the repository root, including .nojekyll. Enable Pages from main / root. No build or application subfolders are required. Local JavaScript and CSS URLs include a release version so updated code is loaded after upload.

## Reference screening and documented criteria · 27 December 2026

Accepted (green) means the measurement meets the displayed criterion. Out of limit (red) means it exceeds that criterion. A rule prefixed Ref. is a reference screen, not verification of the vessel's installed alarm or approved operating envelope. Review basis remains where no usable criterion or required reference is available; missing measurements show Review.

The site, PDF and Excel use the same results. Excel also records Evaluation mode, Application and Documented-basis status, so an approximate reference screen cannot be confused with a verified manufacturer assessment. The main table remains concise. Basis gives the book title, section and page as plain text, without hyperlinks.

Nearest-load shop data remains visible without interpolation. Filter and cooler pressure-drop screens use shop +50%; fuel-index screens use shop +10%. Cooler thermal screens use the air/water temperature differences, not absolute outlet temperatures alone. These uncorrected screens do not establish matching scavenge pressure, Pi, fuel or clean-state conditions. Where those conditions are documented, the stricter documented assessment is retained separately.

The engine-speed fallback is explicitly labelled 105% of shop-test rated speed; it is not called verified installed SMCR. Oil normal ranges, the SMCR exhaust-pressure ceiling and tropical design temperatures are labelled reference screens. Unknown coolant circuit gives an unambiguous result only below both design maxima or above both; between them the circuit is required.

Scavenge temperature is compared with both published 55°C automation-manual and 65°C ambient-paper references: below both is Accepted; at/above both is Out of limit; between them requires the installed alarm. A documented vessel alarm takes precedence. MC/MC-C pressure-rise guidance is 35 bar, ME-B guidance 40 bar. ME-C screens check both published 35/40 bar maxima, retaining Review basis between them unless an applicable vessel limit is documented. Every cylinder is checked, including the highest rise.

## Shop-test monitoring · 27 December 2026

The imported measurement is compared automatically with the displayed value from the nearest recorded shop-test load point. No manual monitoring comparison form or confirmation is required.

| Parameter | Criterion |
| --- | --- |
| Average Pi | No limit defined. |
| Average Pmax | ±5% vs shop test. |
| Average Pcomp | ±5% vs shop test, applied directly to Pcomp. |
| Average E/G temperature | At most shop test +50°C. |
| SFOC | At most shop test +5%. |
| Scavenge pressure | At least 90% of shop test (−10%). |

These are user-selected monitoring criteria, evaluated on the as-reported values. Pcomp now uses the displayed pressures directly, not the earlier absolute-pressure ratio. There is no automatic ISO correction, Pi matching or reference interpolation. The full scope is recorded in Basis / Engine limits and in Excel Application; the evaluation table, PDF and comments show only the short rule.

Within-boundary readings display Accepted in green. Exceedances display Out of monitoring limit in red. Missing measurements or shop references remain Review; invalid readings remain Review basis. Neither review status counts as an alarm. Old manually entered monitoring values are retained in browser history but are ignored by these direct shop-test checks.

Cylinder checks are independent: Pi ±0.5 bar, Pmax/Pcomp ±3 bar, E/G ±50°C and selected fuel index ±3 from the cylinder mean. The average +50°C shop-test check does not alter cylinder balancing.

Verified corrected SFOC contractual assessments remain a separate SFOC contractual guarantee row when applicable. T/C maximum and documented installed settings retain their existing handling. Engine-family mismatch blocks acceptance.

The included LIMITS_AUDIT.md describes published scopes and this reference-screening application. Saved reports and protected shop/trial reference data are retained. No Firebase payload update, ISO correction, interpolation or shared cloud history is introduced. Upload all ZIP contents to the repository root; the JavaScript/CSS release tag prevents stale rule files after upload.

## Alarm presentation

Only statuses displayed as Out of limit or Out of monitoring limit contribute to alarm counts, alert lists, the Out of limit filter, and generated alarm comments. Review basis, missing inputs and missing references remain visible in All parameters and the complete PDF/Excel evaluation; they are not alarms. With zero limit exceedances the comment reads No out-of-limit results, without claiming that unassessed rows are accepted. Review basis never contributes to alarms. Selected monitoring exceedances do.

## KAPSALI reference installation

Tankers now supports APNOIA and KAPSALI. All 11 existing bulk-carrier profiles are retained. The protected reference document must also be updated using the separate private Firebase package; the public website ZIP does not contain vessel reference values.

Use the existing project performance-tool-291b7 and existing account. Authentication configuration and Firestore access rules remain the same. Passwords are not included. Do not upload the private update package to GitHub.

The vessel name inside ENG-004 selects its profile. KAPSALI reads its own legacy XLS layout, including vessel L9, date A24, load E24 and all six cylinder readings. Engine-label differences remain advisory; vessel identity and cylinder layout are checked. New monthly XLS/XLSX reports read their current cells and dates.

Declared report load is used for shop comparison. Power-derived load is a separate source check. KAPSALI uses its matching ML-5006 / H-1927 shop test. Source PS and g/PS.h are converted consistently to kW and g/kWh. Measured SFOC and source ISO SFOC are separate; report ISO correction is not applied. Source Pi and brake MEP are separate.

Sea trials are used only in Propulsion. KAPSALI Power-RPM uses three measured engine-performance pairs. Speed-Power uses the single corrected mean as reported, with its source discrepancy noted and no prediction curve from one point. Actual trial points, provenance and conversion notes remain available in Reference and chart exports. No maker operating envelope is introduced by this update.

Imported reports remain in the local browser under the existing history key. Use the same site domain and browser profile to retain that local history. This update does not add shared cloud report storage.

The included third-party license files belong with their components. No analytics integration is initialized.
