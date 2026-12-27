# Centrofin Performance Tool

Static website for GitHub Pages. Extract the website ZIP and upload all included files directly to the repository root, including .nojekyll. Enable Pages from main / root. No build or application subfolders are required. Local JavaScript and CSS URLs include a release version so updated code is loaded after upload.

## Evaluation audit · 27 December 2026

Every configured parameter has been reviewed for numerical value, engine-family applicability, comparison basis and source scope. See LIMITS_AUDIT.md. Sources in the Engine limits Basis column are plain bibliographic references, with book title, section and page, without hyperlinks.

Accepted (green) and Out of limit (red) apply only to an evaluated rule with its required basis. Review basis (amber) means the applicable limit or comparison conditions are unverified. Missing readings or references show Review. Labels, rules and colours match the page, PDF and Excel exports.

Average Pi/Pmax/Pcomp/EGT no longer use the cylinder-balancing tolerances against the nearest shop-test point. Their readings and raw differences remain visible with Review basis. The unverified ±10% scavenge-pressure comparison is also inactive. Nearest-load values are displayed without interpolation and cannot by themselves establish equal operating conditions.

Cylinder monitoring retains Pi ±0.5 bar, Pmax ±3 bar, Pcomp ±3 bar (training guidance), and the user-selected E/G ±50°C and pump index ±3 in reported units. These checks do not certify installed alarm settings. Engine-family mismatch prevents acceptance in both main and cylinder tables.

Filter/cooler pressure-drop and thermal-difference guidance require matching scavenge pressure and a documented clean basis. Fuel-index guidance requires matching Pi and a documented index/fuel basis. Back pressure requires the SMCR measuring basis; the 300 mmWC design recommendation is not an operating alarm. RPM requires confirmed SMCR and the approved speed ceiling; shop-test MCR is not silently treated as SMCR. Design temperatures 32/36/45°C carry no automatic operating verdict.

Published scavenge alarm descriptions differ between automation manuals and the 2024 ambient paper. The tool requires the installed alarm setting. MC/MC-C pressure-rise guidance is 35 bar; ME-B guidance is 40 bar. ME-C references contain revision-dependent 35/40 bar values and require the applicable installed limit. Pressure rise checks each cylinder, including the highest value. Oil normal ranges require the documented oil arrangement, measuring point and operating basis. Normal ranges are not alarm/shutdown settings.

SFOC requires verified corrected measured/reference values, the contractual guarantee point and its applicable tolerance. The S50ME-B9.3 guide's 5/6/7% values are not automatically extended to other engine models or monthly reports. No automatic ISO correction is introduced. T/C limits remain component-specific; supplied documented maxima are retained. A source cell reused for both system-oil and T/C-oil pressure does not identify a separate T/C reading; the latter remains blank with a source warning.

Saved reports and protected shop/trial reference data are unchanged. Existing unsupported comparison settings migrate to inactive values. No Firebase payload update is required. Upload all ZIP contents to the repository root; the JavaScript/CSS release tag prevents stale rule files after upload.

## KAPSALI reference installation

Tankers now supports APNOIA and KAPSALI. All 11 existing bulk-carrier profiles are retained. The protected reference document must also be updated using the separate private Firebase package; the public website ZIP does not contain vessel reference values.

Use the existing project performance-tool-291b7 and existing account. Authentication configuration and Firestore access rules remain the same. Passwords are not included. Do not upload the private update package to GitHub.

The vessel name inside ENG-004 selects its profile. KAPSALI reads its own legacy XLS layout, including vessel L9, date A24, load E24 and all six cylinder readings. Engine-label differences remain advisory; vessel identity and cylinder layout are checked. New monthly XLS/XLSX reports read their current cells and dates.

Declared report load is used for shop comparison. Power-derived load is a separate source check. KAPSALI uses its matching ML-5006 / H-1927 shop test. Source PS and g/PS.h are converted consistently to kW and g/kWh. Measured SFOC and source ISO SFOC are separate; report ISO correction is not applied. Source Pi and brake MEP are separate.

Sea trials are used only in Propulsion. KAPSALI Power-RPM uses three measured engine-performance pairs. Speed-Power uses the single corrected mean as reported, with its source discrepancy noted and no prediction curve from one point. Actual trial points, provenance and conversion notes remain available in Reference and chart exports. No maker operating envelope is introduced by this update.

Imported reports remain in the local browser under the existing history key. Use the same site domain and browser profile to retain that local history. This update does not add shared cloud report storage.

The included third-party license files belong with their components. No analytics integration is initialized.
