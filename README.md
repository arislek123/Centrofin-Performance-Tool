# Centrofin Performance Tool

Static website for GitHub Pages. Extract the ZIP and upload all files directly to the repository root. Enable Pages from main / root. No application subfolders or local build are required.

## APNOIA update

The Tankers section supports APNOIA / 7S50MC-C (MK VII), including all seven cylinders. The protected reference document must also be updated using the separate private Firebase package. Until that update is applied, the website continues to use the previously configured fleet.

Use the existing Firebase project performance-tool-291b7 and existing account. Authentication configuration and Firestore access rules remain the same. Passwords are not included. Do not upload the private update package to GitHub.

The vessel name inside ENG-004 selects its profile. Engine-label differences produce an advisory note and do not block import. Cylinder layout and valid load are still checked. New monthly reports are read from their cells; the application is not tied to an example file or date.

APNOIA uses the declared report load. The power-based load is displayed separately as a source check. Shop-test values are the user-approved sister-vessel reference. Measured SFOC and ISO SFOC remain separate. The supplied shop BMEP is not used as indicated Pi. Source pages, original units and conversion notes are available in Reference.

Sea-trial data is used only in Propulsion. Trial kW uses the document's stated MCR correspondence (15050 BHP = 11060 kW), as approved by the user. Only supplied RPM/power points feed the cubic estimate. No trial ship-speed values are fabricated when they are absent.

Imported reports remain in the local browser under the existing history key. Use the same site domain and browser profile to retain that local history. This update does not add shared cloud report storage.

The included third-party license files belong with their components. No analytics integration is initialized.
