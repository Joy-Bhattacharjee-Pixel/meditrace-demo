# MedTrace demo

A responsive React demonstration of a pharmaceutical supply-chain traceability platform.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite.

## Included demo flows

- Secure-looking login with remembered browser session and working sign-out
- Role-based navigation and action permissions for administrator, regulator, manufacturer and pharmacy users
- Regulator dashboard with supply-chain metrics and live activity
- Medicine UUID verification with a full custody timeline
- Ownership transfer creation and confirmation
- Populated medicine, transfer, licence and supply-partner registries
- Working forms for batch registration, custody transfers, licences and partners
- Team invitation and role-management view
- Editable workspace settings and compliance alert preferences
- Responsive desktop and mobile navigation

All names, identifiers and records are illustrative demo data.

## Demo accounts

All demo accounts use the password `Demo@123`.

- `admin@medtrace.demo` — full platform and access management
- `regulator@medtrace.demo` — licensing, inspection and audit access
- `manufacturer@medtrace.demo` — batch registration and custody transfers
- `pharmacy@medtrace.demo` — verification and pharmacy custody tools

Authentication and authorization are simulated in the browser for demonstration. A production deployment must enforce identity, sessions and permissions on a secure backend.
