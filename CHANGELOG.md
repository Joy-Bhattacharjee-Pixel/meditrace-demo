# MedTrace — client requirement alignment (serialized traceability)

## Release summary

The preceding role-dashboard demo has been upgraded to demonstrate drug-specific manufacturing authorisation and individually serialized medicine packs. Original branding, React/Vite architecture, role switch, public verification, organisation licence management, partner management, team access, settings, exports and reset controls are retained. The feature coverage described here is for a browser-local presentation demo, not verified production compliance.

| Previously missing or partial requirement | Updated implementation |
|---|---|
| Drug type registration | Regulator-managed Drug registry, including drug name, generic name, strength, form and approval/suspension |
| Drug-specific manufacturing licences | Manufacturer + drug + effective period; issue, renew, suspend; production rejects mismatches and invalid licences |
| Individual UUIDs | Distinct UUID per medicine pack; per-unit QR download and batch UUID CSV |
| Ownership transfer | Select quantity or exact UUIDs; direct manufacturer-to-pharmacy and optional distributor route; accept or reject; remaining stock unaffected |
| Pharmacy-to-consumer sale | Record one UUID at a time, decrement available stock, anonymous final consumer ownership, prevent duplicate sales |
| Full traceability history | Recorded drug approval, manufacturing authorisation snapshot, production, issued transfers, acceptance/rejection and sale; search by UUID |
| Public verification | Exact UUID lookup, six illustrative outcomes including sold, individual history, current and historical licence information |
| Role dashboards | Dynamic drug, licence, production, serialized inventory, transfer, sales and verification metrics; organisation-scoped views |
| Audit and compliance demonstration | Timestamped simulated events, actors and affected UUIDs, verification history, alerts, CSV/JSON exports and business-rule validation |
| Secure/scalable/regulatory production platform | Not implemented or claimed; requires backend and review of the client's technical roadmap |

## Modified files (9, compared to meditrace-role-dashboard.zip)

| File | Changes |
|---|---|
| `src/main.jsx` | New sidebar and page routing, individual unit registry and pagination, transfer receipt UUID list, sale controls, scoped detail records, notifications, UUID audit search, presentation guide |
| `src/demo-data.js` | v3 seed and storage schema; drug registry and licence validity rules; UUID generation; batch and unit records; selected-unit transfer and receipt logic; individual sale; audit references and verification checks |
| `src/role-dashboard.js` | Dynamic role-specific metrics for registered drugs, manufacturing licences, production batches, serialized units, current inventory, transfers and consumer sales |
| `src/verification.jsx` | Unit-specific QR text and lookup; sold scenario; historical licence and drug registration details; exact UUID transfer and sale timeline |
| `src/styles.css` | Added responsive serialized unit selection, pagination, status indicators, UUID tables, dashboard six-card layouts and related styling using existing theme |
| `tests/demo-data.test.js` | Updated persistence, QR and legacy organisation/team regression coverage to v3 data |
| `tests/role-dashboard.test.js` | Updated five-role dashboard tests, partial transfer and individual sale counts, new drug/licence metrics and scope |
| `README.md` | Updated installation, client presentation walkthrough, sample UUIDs, schema, role features and verification limits |
| `CHANGELOG.md` | Added current file change summary and requirement mapping, preserving earlier release history |

## New files (3)

| File | Purpose |
|---|---|
| `src/traceability-pages.jsx` | Drug registry, drug licences, licensed production, selected-unit transfers, individual sales and verification logs |
| `src/ui.jsx` | Extracted reusable existing UI components and improved CSV export for structured audit fields |
| `tests/traceability.test.js` | Automated tests for the new drug licensing and serialized traceability workflows |

## Unchanged files (7)

`.gitignore`, `index.html`, `package.json`, `package-lock.json`, `public/favicon.svg`, `src/vendor/qrcode.js`, `src/vendor/LICENSE.txt`.

No new dependency installation requirements, no removed source files. The existing npm test command discovers the new test file automatically.

## Decisions and validation

- One medicine unit means one saleable pack; exact unit granularity should be confirmed before production.
- New v3 storage uses 28 example packs, replacing the prior batch-only dataset in the active demo. Previous browser data is not migrated or deleted. Maximum 500 units per batch / 1,500 units total. No cross-device synchronization.
- Government regulator manages drug-specific records; administrator has oversight. Existing demo administrator can act on behalf of unrepresented organisations for receipts. Distributor remains optional. No patient-identifying data is required for a consumer sale.
- The current code simulates licence/compliance rules, roles, audit trails and registry lookups. A UUID lookup cannot establish physical authenticity; production security, real government checks, tamper-proof audit, medical-supply rules, hosting and regulatory validation are outside this delivery.
- `npm test`: 29 passed, 0 failed. Six JS/JSX source modules transpile without syntax diagnostics; relative imports resolve. A generated UUID QR was decoded independently with OpenCV.
- npm offline installation failed because the dependency cache did not contain yallist. The actual Vite production build, browser visual/workflow and real camera test still need local verification. Follow README before presenting.

---

# Earlier release history

# MedTrace — role-specific dashboard update

Baseline for this update: `meditrace-enhanced.zip` (the previous enhanced demo). All original features and design are retained. The existing dependency lockfile and browser storage key are unchanged.

## Modified files (5)

| File | Changes in this update |
|---|---|
| `src/main.jsx` | Replaced the shared network dashboard with role-specific titles, KPIs, charts, actions and activity; role switch resets the overview date filter; scoped medicine, transfer, audit, search and notification views; notification read state per role. |
| `src/demo-data.js` | Added organisation metadata to new verification checks and audit events, including both participants in a custody transfer; tagged seed events. Existing browser-local v2 data remains readable. |
| `src/styles.css` | Preserved original design and added responsive styling for the role scope header, date-filter explanation, longer KPI labels and empty activity states. |
| `README.md` | Updated instructions, dashboard definitions, scope and testing notes. |
| `CHANGELOG.md` | Added this release's file-by-file changes and verification results; retained previous release history below. |

## Added files (2)

| File | Purpose |
|---|---|
| `src/role-dashboard.js` | Pure role scope and dashboard calculation functions, including live custody metrics, historical date filters, compliance watchlist and role-specific actions. |
| `tests/role-dashboard.test.js` | Ten new tests covering five distinct role dashboards, network vs organisation scope, stock and handover updates, verification scope, date filters, legacy records and empty states. |

## Unchanged files (9)

`.gitignore`, `index.html`, `package.json`, `package-lock.json`, `public/favicon.svg`, `src/verification.jsx`, `src/vendor/qrcode.js`, `src/vendor/LICENSE.txt`, `tests/demo-data.test.js`.

## Current release verification

- `npm test`: 20 passed, 0 failed (10 existing workflow tests + 10 role dashboard tests).
- TypeScript transpile syntax check: passed for `src/main.jsx`, `src/verification.jsx`, `src/demo-data.js`, `src/role-dashboard.js` and `src/vendor/qrcode.js`.
- `npm ci --offline`: blocked because a required dependency (`yallist`) is not cached. The previous environment also could not access the npm registry. Full production build and browser end-to-end validation are not certified here; run `npm ci`, `npm test`, `npm run build` and `npm run dev` locally.

## Design and scope decisions

- Administrator and regulator remain network-wide; manufacturer, distributor and pharmacy get organisation-linked views. Public verification and the network partner directory stay network-wide by design. This is UI-level filtering, not production authorisation.
- Dashboard values come from actual demo records, not separately hardcoded role statistics. Current stock/pending receipts/renewals are snapshots; period-based totals and activity obey the selected period.
- Preserve existing LocalStorage data and use the same v2 storage key. Older activity is scoped when identifiable; old verification checks without actor/organisation metadata remain in the network totals only. New checks carry the role organisation.
- Existing sample inventory may show zero pending receipts or dispatch-ready stock for some roles until a demo action is performed. This is intentional, not a missing dashboard.
- Continue whole-batch demo transfers and browser-local persistence, without backend or dependency changes.

## Local acceptance checklist

1. Sign in as administrator. Switch through all five roles using the sidebar. Confirm distinct heading, organisation, four KPI labels and chart title for each role.
2. Register a 12-unit batch as manufacturer; ready-to-dispatch increases by 12. Dispatch to distributor; pending dispatches and incoming receipts increase, and distributor custody increases only when receipt is accepted.
3. Transfer the batch to pharmacy, accept and dispense. Pharmacy stock increases on acceptance and decreases on dispensing; units dispensed increases by 12. Verify a known and unknown code as pharmacy and confirm that only pharmacy's own verification count and the network regulator totals reflect those checks.
4. Confirm distributor/pharmacy linked medicine, transfer, audit and notification views exclude unrelated organisations' records. Review regulator watchlist and licences. Switch roles and refresh to confirm persistence.
5. Verify period filtering and responsive layout on desktop and mobile. Confirm no console errors and all quick actions work. Deploy only after these local checks pass.

---

# Previous release — original enhancement changelog

Baseline: `meditrace-demo.zip` supplied by the client. The original project was preserved separately during editing. This ZIP contains the complete enhanced source (no `node_modules` or build output).

## Modified files (5)

| File | What changed |
|---|---|
| `src/main.jsx` | Preserved the original visual structure and login/sidebar; implemented distributor login and role switching, dynamic dashboard and date filter, medicine/transfer/licence/partner/team search and filters, action modals, whole-batch receipt approval/rejection, dispensing, QR display, global search, public route, audit log, notifications, CSV/JSON export, settings, reset and help guide. |
| `src/styles.css` | Retained the original stylesheet and added responsive styling for charts, role switcher, modal/details, QR labels, verification states, public page, alerts, buttons and mobile layouts. |
| `index.html` | Updated the page title and added the branded favicon. |
| `package.json` | Added `npm test` using Node's built-in test runner. No dependency changes. |
| `README.md` | Added setup, all five demo accounts, presentation steps, sample codes, deployment guidance and limitations. |

## Added files (6)

| File | Purpose |
|---|---|
| `src/demo-data.js` | Shared demo dataset, role permissions, sample scenarios, dates/IDs, LocalStorage loading, validation, batch creation, transfer/receipt/dispensing workflows and verification/audit logic. |
| `src/verification.jsx` | Verification drawer, public verification page, scenario buttons, real QR generation/download, native camera/image QR decoding where supported and explicitly simulated fallback. |
| `src/vendor/qrcode.js` | Browser-compatible local QR encoder assembled from upstream QRCode for JavaScript, avoiding a new npm dependency. |
| `src/vendor/LICENSE.txt` | QR encoder copyright and open-source licence notices. |
| `public/favicon.svg` | Branded MedTrace shield favicon. |
| `tests/demo-data.test.js` | Ten automated workflow and QR matrix tests. |

## Added documentation (1)

- `CHANGELOG.md` — this change list, testing evidence and implementation limitations.

## Unchanged files (2)

- `.gitignore` — original ignored paths retained.
- `package-lock.json` — original exact dependency lockfile retained; there are no new npm dependencies.

## Testing evidence

| Check | Result |
|---|---|
| `npm test` / `node --test tests/*.test.js` | 10 passed, 0 failed. |
| JSX/JS syntax transpilation | Passed for `main.jsx`, `verification.jsx`, `demo-data.js` and local QR encoder using TypeScript transpilation. |
| Independent QR decoding | OpenCV decoded `MED-8F4A-92CD-71B0` from the generated QR matrix. |
| Dependency installation / Vite build | Blocked: this environment could not resolve/reach `registry.npmjs.org`; no successful production build. |
| Browser UI / mobile visual QA | Blocked: Chromium returned `ERR_BLOCKED_BY_ADMINISTRATOR` for navigation to the local test harness. No end-to-end browser test or visual certification. |
| Live camera / uploaded-image scanning | Not tested in this environment. Native API support and camera permission are required. |
| Hosting | Not deployed. Build and deploy on a static HTTPS host after local QA. |

The Node tests cover all five verification outcomes, case/whitespace normalization, batch validation and permission, a complete manufacturer → distributor → pharmacy → consumer journey, recipient-only approval, rejection/retry, invalid handovers, audit history, licence-linked partner registration, team invitation, persisted data recovery and QR generation.

## Acceptance checks to run on your machine

1. `npm ci`, `npm test`, `npm run build`, and `npm run dev` must succeed.
2. Run the complete customer presentation in README.md. Confirm dashboard totals and audit entries change after each action, and data survives a page refresh.
3. Confirm each role sees the expected navigation and that a sender cannot accept its own transfer. Verify reject/reissue.
4. Confirm each sample code returns its expected outcome; scan a downloaded QR on a compatible browser and exercise the manual fallback on an unsupported one.
5. Test global and registry search, all filters, notifications, partner details, licence renewal, team edits, CSV/JSON export, preferences and reset.
6. Check desktop and mobile layouts at 1440px and 390px widths; inspect browser console and keyboard navigation.
7. Deploy to static HTTPS hosting and check `/#/verify` without login. Do not assume new data is shared between devices.

## Scope decisions

- Keep the original React/Vite application, dependencies and navy/teal design; add local demo logic rather than backend development.
- Use one batch identifier and whole-batch transfers/dispensing to make custody consistent without implementing a production inventory system.
- Use LocalStorage, so demo data persists only on the same browser and origin. A reset restores sample scenarios.
- Native camera/image QR decoding is optional and browser-dependent; real generated QR labels and manual/sample verification are available without a QR scanning npm package.
- Provide CSV/JSON exports instead of signed PDF certificates, production reports or real licence documents.
- Roles, licences, alerts and audit history are fictional and browser-local. No real medicine authentication, regulated operations, government API, blockchain, email delivery or production security is provided.


---

# MedTrace — verification logs and audit history update

## Scope
Updated the latest client-aligned React/Vite frontend demo. Preserved the design, user roles, role-specific dashboards, per-unit UUID traceability, drug-specific licensing, partial transfers and individual sales. No dependencies were added.

## Verification logs
- A fresh seed has 8 fictional checks, calculated against the actual sample UUID records: Registered (3), Sold (1), Unknown (1), Expired (1), Flagged (1), In transit (1). Every seeded check has a corresponding audit event.
- Each new check records a unique ID, submitted UUID, result at lookup, actor/role/organisation, exact timestamp (shown in UTC), entry method (manual, sample, simulated QR, camera QR or image upload), channel (workspace/public portal), and the available medicine, batch, drug, manufacturing licence, expiry and custody/status snapshot.
- Detail dialog includes the linked audit event. Search, result/source/date filters, pagination and filtered CSV export.

## Audit history
- A fresh seed has 60 structured sample events, including original traceability operations, organisation licensing and partner creation, individual drug registration/licensing, manufacturing, issue/acceptance of transfers, sales, compliance flagging and verification. Completed sample transfers include separate issuance and receipt events.
- Each new event stores event ID, actor, role, actor organisation, exact timestamp, event category, source, outcome, relevant record/reference IDs, affected UUIDs and applicable before/after or observed-state fields. Transfer and sale events include quantity, sender/recipient, status and custodian transitions. Rejected transfers retain sender custody; the same UUID follows the complete journey.
- Event details display recorded snapshots, notes, linked UUIDs and up to eight related events in the role's view. Search includes nested UUID/reference fields; category/source/date filters, pagination and filtered CSV export are provided.
- Settings, organisation licence renewal and team access changes also have structured audit metadata.

## File-by-file changes

### Added (3)
| File | Purpose |
|---|---|
| `src/audit-records.js` | Structured event/check record helpers, reference snapshots, timestamp formatting, categories and filtering. |
| `src/audit-pages.jsx` | Enhanced verification logs and audit history screens with filters, details dialogs, related events and CSV controls. |
| `tests/audit-records.test.js` | Nine tests for sample history, accurate tracking, snapshots, role scope, filters and upgrades. |

### Modified (10)
| File | Changes |
|---|---|
| `src/demo-data.js` | Seeded checks and detailed events; explicit snapshots for regulatory, manufacturing, transfer, sale, verification and other records; non-destructive upgrade of v3 saved data. |
| `src/main.jsx` | Integrated new screens, passed verification method/channel, persisted upgraded records and enriched settings, organisation licence renewal and team-access audit events. |
| `src/verification.jsx` | Captures manual, sample, simulated QR, camera QR and QR image input methods. |
| `src/traceability-pages.jsx` | Removed superseded verification log component (now implemented in audit-pages.jsx). |
| `src/styles.css` | Responsive ledger filters, tables, status/source indicators and detail/related-event layout. |
| `tests/demo-data.test.js` | Updated seed/persistence assertions for initial verification records. |
| `tests/role-dashboard.test.js` | Updated verification metric tests to compare against the seeded baseline. |
| `tests/traceability.test.js` | Updated verification test to count new checks above the sample baseline. |
| `README.md` | Updated test count, verification/audit walkthrough and saved-data upgrade notes. |
| `CHANGELOG.md` | This release's change report appended. |

**Summary:** 10 existing files modified, 3 added; 9 existing files unchanged. Total 22 files. No files removed. `package.json`, `package-lock.json`, `index.html`, `src/role-dashboard.js`, `src/ui.jsx`, QR vendor files, favicon and `.gitignore` remain unchanged.

## Existing browser data
The application continues to use `medtrace-demo-data-v3`. Fresh installations include all 60 structured sample audit events. Existing v3 data is retained; an audit-revision marker ensures eight sample checks are added once and stored on the first load. These sample checks reflect actual lookup-time state rather than claiming past outcomes. Earlier events/checks are marked `Legacy record`; unavailable historical fields are not fabricated. Resetting the demo restores the full fresh sample dataset but deletes this browser's local changes. Export first if necessary.

## Validation and limitations
- 38/38 Node business-logic tests passed (29 existing regression tests + 9 new tests).
- All eight top-level JS/JSX modules transpile without syntax diagnostics, and relative imports resolve.
- Offline `npm ci` was blocked because the npm cache lacks `yallist-3.1.1`; therefore the exact Vite production build, full browser rendering and live-camera workflow remain unverified. Run locally before presenting.
- The new data is fictional. The local audit ledger is descriptive, not tamper-proof or production-grade regulatory evidence. No production authentication, real government integration, patient identity collection or backend was added.

## Local run
```sh
npm ci
npm test
npm run dev
# after verifying in a browser
npm run build
```

Client presentation: sign in as Administrator, open Verification logs and show the eight sample checks; select a check and open its linked audit event. Open Audit history, search a known UUID or transfer ID, choose View details, and demonstrate before/after ownership. Perform a new verification or handover and show its newly recorded event. Use Switch demo role to show organisation-specific records.
