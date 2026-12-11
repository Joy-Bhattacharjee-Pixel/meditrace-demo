# MedTrace — serialized medicine traceability demo

This version extends the existing React/Vite, navy-and-teal MedTrace application to demonstrate the client's drug-specific licensing and individual medicine tracking requirements. It remains a frontend-only, browser-local customer presentation prototype, not a production pharmaceutical system.

## Run locally

Use Node.js 22 LTS (or a compatible Node.js version). Extract the ZIP into a folder, open the folder containing `package.json` in a terminal, then run:

```bash
npm ci
npm run dev
```

Open the URL printed by Vite (normally http://localhost:5173). No new npm dependencies or backend services are required. The original dependency lockfile is retained.

```bash
npm test          # 38 automated business-logic tests; works without npm dependencies on Node 22
npm run build     # builds dist/ after npm ci
npm run preview   # previews the production build
```

For an online demo, deploy `dist/` to a static HTTPS host after local verification. Public verification is available at `/#/verify`; the QR stores the UUID, not a URL. Hosting is not included.

## Demo accounts

All use the simulated password `Demo@123`. Use the **Switch demo role** dropdown in the sidebar to move between roles. Switching roles returns to a dynamically calculated role-specific dashboard, preserving this browser's data.

| Role | Email | Organisation |
|---|---|---|
| Administrator | admin@medtrace.demo | UK Medicines Authority |
| Government regulator | regulator@medtrace.demo | UK Medicines Authority |
| Manufacturer | manufacturer@medtrace.demo | WCK Manufacturing UK |
| Distributor | distributor@medtrace.demo | Northline Distribution |
| Pharmacy | pharmacy@medtrace.demo | GreenCross Pharmacy |

## Presentation walkthrough: government to consumer

1. Switch to **Government regulator → Drug registry → Register drug**. Enter a fictional drug name, generic name, strength and dosage form. Register & approve the drug.
2. Open **Drug licences → Issue drug licence**. Choose WCK Manufacturing UK, the newly registered drug, today's valid-from date and a future expiry. Issue the licence. Existing expired and suspended examples demonstrate restrictions.
3. Switch to **Manufacturer → Production batches → Register batch**. Select the authorised drug and matching valid licence, enter a batch number, quantity of 5 packs and future medicine expiry. Save. Five separate UUIDs are generated. Download the first QR and export the complete UUID list as CSV.
4. Open **Production batches → View UUIDs** to inspect each pack. Copy the first UUID or download its QR from the medicine details. The unit registry can be searched by UUID or batch number.
5. Open **Ownership transfers → Issue transfer**. Select the new batch and GreenCross Pharmacy. Enter quantity 2 and click **Select first units**, or choose the two exact UUID checkboxes manually. Submit. The two selected units are now reserved in transit; the other three remain available at the manufacturer. For the optional distributor route, select Northline Distribution first and then transfer from the distributor to the pharmacy.
6. Switch to **Pharmacy → Ownership transfers**, find the new transfer, click Review receipt and Accept receipt. The accepted UUIDs move into pharmacy inventory. Rejecting instead releases the pending units back to their sender without changing ownership.
7. Open **Sales & dispensing → Record sale**. Select one of the accepted UUIDs and confirm. Exactly one pack is sold; the other remains in stock. Consumer identity is not collected. A sold UUID cannot be transferred or sold a second time.
8. Open **Public verification** from the top bar. Enter the sold UUID and click Verify. The result includes the drug registration, historical manufacturing licence, current licence status, expiry, current owner and individual transfer/sale timeline. Test the same batch's other UUID to show its distinct history.
9. Switch to **Government regulator → Verification logs** and **Audit history**. Find the events, actors, times and affected UUIDs. Search by UUID and export CSV where needed. Review the Drug licences and Drug registry screens to demonstrate renewal and suspension rules.
10. Switch to Administrator → Settings → Reset demo data before starting a new meeting. Export JSON first if you want to preserve the current demonstration state.

## What changed in the dashboards

| Role | Main dashboard information |
|---|---|
| Administrator | Registered drug types, licensed manufacturers, active drug licences, serialized units, ownership transfers, final sales |
| Regulator | Drug registrations, valid drug licences, licence exceptions, flagged/expired units, verification alerts, production batches |
| Manufacturer | Authorised drug types, production batches, UUIDs generated, ready stock, pending dispatches, transferred units |
| Distributor | Current custody, incoming receipts, outgoing shipments and completed handovers |
| Pharmacy | Usable stock, incoming receipts, accepted units, units sold, expiry/flagged exceptions and verification checks |

The period selector filters historical metrics; stock, licence validity and pending handovers are live snapshots. Admin and regulator have network-wide views. Operational roles use organisation-linked records (including historic transfers and incoming receipts) with current custody counted separately. The drug catalogue and partner directory are shared presentation records. These are not enforceable security boundaries.

## Public verification scenarios

The public portal and verification drawer include sample scenario buttons. You can also enter the following stable illustrative UUIDs manually:

| Scenario | UUID |
|---|---|
| Registered | `10000000-0000-4000-8000-000100000001` |
| Unknown | `99999999-9999-4999-8999-999999999999` |
| Expired | `10000000-0000-4000-8000-000500000001` |
| Flagged | `10000000-0000-4000-8000-000600000001` |
| In transit | `10000000-0000-4000-8000-000200000001` |
| Sold | `10000000-0000-4000-8000-000300000001` |

Newly manufactured packs get randomly generated v4 UUIDs using browser cryptographic randomness, with duplicate detection. Seeded UUIDs are fixed for repeatable presentations. Individual QR labels are generated using the existing local QR encoder. Camera and image scanning require browser support for BarcodeDetector and appropriate permissions (usually HTTPS or localhost); manual UUID entry and explicitly labelled simulated scanning remain available. Scanning a QR containing a UUID does not prove the physical pack is genuine.

## Business rules and demo boundaries

- Drug types and manufacturer-specific drug licences are separate from organisation licences. Only the government regulator demo role can register, suspend or restore drug approval and issue, renew or suspend a drug licence. Admin monitors records. A valid matching drug licence and organisation licence are required before production. Licence validity is based on its effective dates and suspension status; current drug suspension prevents new manufacture and simulated transfer/sale of existing packs.
- Each produced pack has its own UUID, batch reference and historical drug/licence snapshots. Renewals or suspension do not rewrite those snapshots. Licence expiry blocks new production; existing packs are not automatically declared counterfeit because a licence later expires. Drug suspension flags existing records in this demo.
- Only selected units are reserved for a transfer, with quantity and UUID list recorded. Ownership changes after receipt acceptance. Duplicate, pending, foreign, expired, flagged and sold unit selections are rejected. Direct manufacturer-to-pharmacy and optional distributor routes work. Other illustrative organisations may be handled by the demo administrator on behalf of the receiving organisation.
- Sales record one pack and final anonymous consumer ownership. Public lookup searches the exact UUID (case-insensitive). Audit and verification logs include actor, timestamps, event references and affected unit IDs when applicable; CSV and JSON exports are provided.
- The v3 LocalStorage key `medtrace-demo-data-v3` intentionally starts with a new dataset of 28 serialized packs, 6 batches, 8 drug types and 7 drug-specific licences. Older v2 batch-only data is not silently converted; it remains under its original key. The demo cap is 500 packs per batch and 1,500 total units to limit browser storage usage. Storage failures are displayed and may result in loss on reload. Seed dates are relative to the day the demo is initialized/reset. Newly created records are not shared across browsers, devices or origins.
- This is not a production pharmaceutical application. No real government validation, secure authentication, immutable audit ledger, server-side permissions, clinical decision support or regulatory certification is implemented. The meaning of a medicine unit is assumed to be one saleable pack. Medical supplies outside pharmaceutical drug licensing require further requirements from the client. No patient personal data should be entered.

## Verification and remaining checks

38 automated tests pass, including the original 29 regression cases and nine detailed verification/audit cases. All eight top-level application JS/JSX modules pass TypeScript transpilation syntax checks and relative imports resolve. The offline npm installation is blocked by the missing yallist dependency. The exact Vite production build, browser visual/workflow testing and live-camera scanning have not been verified for this release. Run `npm ci`, `npm test`, `npm run build`, and the presentation walkthrough locally before presenting.

See `CHANGELOG.md` for the file-by-file change report. The local QR encoder includes upstream open-source QRCode for JavaScript code by Kazuhiko Arase; licence attribution is included in `src/vendor/LICENSE.txt`.

## Verification logs and detailed audit history update

The fresh demo starts with **8 fictional verification checks and 60 sample audit events**, all explicitly labelled `Sample data`. The checks cover all six existing verification outcomes: Registered (3), Sold (1), Unknown (1), Expired (1), Flagged (1) and In transit (1). Sample lookups include internal users and public visitors. Verification results are derived from the matching sample UUID records.

- Open **Verification logs** to see verification IDs, UUIDs, medicine/batch, outcome, actor, organisation, method, channel and UTC timestamp. Select **View details** for the recorded lookup-time state and **View audit event** to open the linked event. Manual entry, sample scenario, simulated QR, camera QR and image-upload QR are distinguished. Camera/image methods depend on supported browser features.
- Open **Audit history** to review registration, licensing, production, transfers, receipt confirmation/rejection, dispensing, verification and workspace changes. Each new event records a unique event ID, actor and role, related record identifiers, timestamp, outcome, affected UUIDs and relevant before/after fields or observed verification state. Transfer issuance preserves the sender's custody until acceptance; rejection restores the unit's available status without changing the custodian.
- Search by UUID, event or reference ID, medicine, batch, licence, actor or organisation. Filter by category/result, source and UTC date range. Both screens have pagination and filtered CSV export. Audit details link to related events within the selected role's scope.
- Existing v3 local data is retained under the same storage key. On the first upgraded load, eight labelled sample checks are added once, with their actual lookup-time results. Prior history is retained as `Legacy record`; only references supported by stored data are added. Missing historical before/after values are not invented. The upgrade is saved automatically. A reset from **Administrator → Settings → Reset demo data** loads the complete new 60-event sample history but discards local changes; export first if needed.
- Audit and verification screens remain browser-local and illustrative, not production-grade immutable logs. No IP address, patient identity or actual regulatory verification is collected.
