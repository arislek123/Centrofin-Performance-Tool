# Centrofin Performance Tool

Static website for GitHub Pages. Extract the website ZIP and upload all included files directly to the repository root, including .nojekyll. Enable Pages from main / root. No build or application subfolders are required. Local JavaScript and CSS URLs include a release version so updated code is loaded after upload.

## Status indicators

All evaluated parameters and cylinder values use Accepted (green), Out of limit (red) or Review (amber). Review covers missing inputs, missing references and missing usable limits. It never counts as acceptance. Numerical tolerances are shown explicitly. As-reported shop-test checks are evaluated directly against the nearest recorded point.

The same labels appear in comparison tables, PDF reports and Excel evaluations. PDF status text is coloured; Excel status columns use native conditional formatting. One shared review note replaces repeated comparison-basis messages in individual rows.

## Engine limits update · 27 December 2026

All 13 configured vessels use engine-family guidance. Cylinder tolerances are Pi ±0.5 bar, Pmax ±3 bar, Pcomp ±3 bar (training guidance), exhaust temperature ±50°C and pump index ±3 in the reported units where cylinder data exists. Pump-index tolerance and ME exhaust tolerance are configured references.

Pressure rise uses a maximum of 35 bar for the configured MC/MC-C families and 40 bar for the configured ME families; no blanket 20 bar minimum is applied. Model-specific system-oil inlet ranges are displayed for MC engines as references; the installed measuring point and alarm settings govern operational decisions. Published scavenge receiver alarm guidance is 65°C; entered vessel alarm settings take precedence.

Filter/cooler pressure drop is compared directly with 150% of the nearest shop-test reference. Pump index is compared with 110%. Cooler approach and water-rise limits use an entered clean baseline or the shop-test temperature differences. Manual comparison-confirmation checkboxes are not required for this reference screening. Nearest-load shop values remain visible without interpolation. Design temperatures are labelled as design references. SFOC still requires verified corrected values, contractual load point and model applicability. No automatic ISO correction is introduced.

Sources and their scope are included in Rules & sources, PDF reports and Excel exports. Existing saved limits migrate to the current guidance; imported reports and report verification are retained. The public update uses the existing protected reference data: no new Firebase reference payload is required for these rule changes.

## KAPSALI reference installation

Tankers now supports APNOIA and KAPSALI. All 11 existing bulk-carrier profiles are retained. The protected reference document must also be updated using the separate private Firebase package; the public website ZIP does not contain vessel reference values.

Use the existing project performance-tool-291b7 and existing account. Authentication configuration and Firestore access rules remain the same. Passwords are not included. Do not upload the private update package to GitHub.

The vessel name inside ENG-004 selects its profile. KAPSALI reads its own legacy XLS layout, including vessel L9, date A24, load E24 and all six cylinder readings. Engine-label differences remain advisory; vessel identity and cylinder layout are checked. New monthly XLS/XLSX reports read their current cells and dates.

Declared report load is used for shop comparison. Power-derived load is a separate source check. KAPSALI uses its matching ML-5006 / H-1927 shop test. Source PS and g/PS.h are converted consistently to kW and g/kWh. Measured SFOC and source ISO SFOC are separate; report ISO correction is not applied. Source Pi and brake MEP are separate.

Sea trials are used only in Propulsion. KAPSALI Power-RPM uses three measured engine-performance pairs. Speed-Power uses the single corrected mean as reported, with its source discrepancy noted and no prediction curve from one point. Actual trial points, provenance and conversion notes remain available in Reference and chart exports. No maker operating envelope is introduced by this update.

Imported reports remain in the local browser under the existing history key. Use the same site domain and browser profile to retain that local history. This update does not add shared cloud report storage.

The included third-party license files belong with their components. No analytics integration is initialized.
