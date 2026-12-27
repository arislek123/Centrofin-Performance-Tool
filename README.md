# Centrofin Performance Tool

Static website for GitHub Pages. Extract the website ZIP and upload all included files directly to the repository root, including .nojekyll. Enable Pages from main / root. No build or application subfolders are required. Local JavaScript and CSS URLs include a release version so updated code is loaded after upload.

## Reference screening and documented criteria · 27 December 2026

Accepted (green) means the measurement meets the displayed criterion. Out of limit (red) means it exceeds that criterion. A rule prefixed Ref. is a reference screen, not verification of the vessel's installed alarm or approved operating envelope. Review basis remains where no usable criterion or required reference is available; missing measurements show Review.

The site, PDF and Excel use the same results. Excel also records Evaluation mode, Application and Documented-basis status, so an approximate reference screen cannot be confused with a verified manufacturer assessment. The main table remains concise. Basis gives the book title, section and page as plain text, without hyperlinks.

Nearest-load shop data remains visible without interpolation. Filter and cooler pressure-drop screens use shop +50%; fuel-index screens use shop +10%. Cooler thermal screens use the air/water temperature differences, not absolute outlet temperatures alone. These uncorrected screens do not establish matching scavenge pressure, Pi, fuel or clean-state conditions. Where those conditions are documented, the stricter documented assessment is retained separately.

The engine-speed fallback is explicitly labelled 105% of shop-test rated speed; it is not called verified installed SMCR. Oil normal ranges, the SMCR exhaust-pressure ceiling and tropical design temperatures are labelled reference screens. Unknown coolant circuit gives an unambiguous result only below both design maxima or above both; between them the circuit is required.

Scavenge temperature is compared with both published 55°C automation-manual and 65°C ambient-paper references: below both is Accepted; at/above both is Out of limit; between them requires the installed alarm. A documented vessel alarm takes precedence. MC/MC-C pressure-rise guidance is 35 bar, ME-B guidance 40 bar. ME-C screens check both published 35/40 bar maxima, retaining Review basis between them unless an applicable vessel limit is documented. Every cylinder is checked, including the highest rise.

## Selected monitoring criteria · 27 December 2026

The selected monitoring checks are Pmax ±5% against a corrected reference at matching Pi, Pcomp ±5% on the absolute compression/scavenge-pressure ratio against a comparable clean reference, mean E/G no more than reference +50°C, ISO/LCV-corrected SFOC no more than reference +5%, and corrected scavenge pressure no less than 90% of reference. These are selected monitoring criteria, not published manufacturer safety limits. Average Pi has no general shop-test tolerance.

For the active imported report, open Reference → Monitoring comparison. Enter the comparison values, the reference Pi or load, and the source. Confirm the corresponding comparison basis. Each report retains its own inputs. Pmax requires matching report Pi; Pcomp, E/G, SFOC and scavenge pressure require matching declared report load and confirmed engine mode. No automatic ISO correction, nearest-point substitution, interpolation, or silent clean-reference assumption is performed. Pcomp uses (Pcomp gauge + barometric)/(Pscav gauge + barometric), with both barometric pressures entered in bar absolute.

Accepted means within the displayed criterion. A failed selected criterion shows Out of monitoring limit in red. Missing comparison values, source or confirmed conditions retain Review basis; missing report measurements show Review. The displayed measured/shop values stay as reported; evaluated corrected values or pressure ratios appear in the rule and in dedicated Excel comparison columns. Cylinder E/G remains separately ±50°C from the cylinder mean; this is independent of the +50°C mean-versus-reference check.

Existing verified SFOC contractual assessments are retained as a separate SFOC contractual guarantee row when applicable. The selected 5% monitoring check does not replace the applicable contract tolerance. T/C speed still requires a documented component maximum. A reused system-oil source cell does not establish a separate T/C-oil reading. Engine-family mismatch blocks acceptance.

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
