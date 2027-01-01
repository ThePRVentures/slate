# Slate validation

## Current test commands

Browser UI tests, generated screenshots, the browser-test npm script and the Playwright dependency have been removed. Retained checks: `npm test`, `npm run build` and `node tests/dev-smoke.js`, run from `E:\businesscopilit\slate`. The results below are historical, not a description of the current test suite.

Validated in the supplied Windows environment using Node.js 20.10.0 and installed Microsoft Edge.

## Results

- `npm test`: **12 tests passed**, 0 failed (backend integration, Market Discovery and environment-file startup checks).
- `npm run build`: React/Vite production build passed.
- `node tests/dev-smoke.js`: same-origin development server serves the React entry, transformed JSX and session API successfully.
- Former browser UI suite: live React scenario passed, with no captured JavaScript runtime exceptions (suite since removed).
- `npm audit --audit-level=moderate`: **0 reported vulnerabilities** at validation time (including development dependencies).

## Backend coverage

- Native `.env` startup, file-only administrator login, environment override precedence, restart without password reset, and no password in startup output or the `/.env` response.
- Required initial-admin credentials, hashed storage, one-admin database constraint, idempotent bootstrap.
- Login success/failure, rotated opaque cookies, CSRF, cross-site rejection, server-side logout and expiry.
- Persisted attempt limits, malformed requests, secure-cookie configuration and security headers.
- Disabled-by-default registration, runtime enable/disable, direct-route enforcement and rejection of client-supplied admin roles.
- Admin-created accounts, temporary-password gate, password change/reset, enabled/disabled status and session invalidation.
- Administrator self-disable/reset protection and member denial for administration endpoints.
- Identical admin/member project access: create/view/search/filter/edit/archive/restore/delete.
- Project input validation, date/status checks, optimistic edit versions, deletion confirmation and retained audit entries.
- Database restart retains accounts, projects and registration setting without requiring bootstrap variables again.

## Live frontend coverage

- Market Discovery: all seven tools filled through the UI, sequential completion, source-linked ratings, 4.05/5 weighted score, blocking/resolving a high-severity challenge, hierarchy, Markdown export, mobile layout, stale-write rejection and upstream invalidation.
- Project create/edit forms no longer expose status or due date; archive/restore remain separate management actions.
- Login page hides Create account while registration is disabled.
- Administrator enables registration and creates a member through the real UI.
- A separate browser session self-registers as a member, sees the admin's project and edits it.
- Public registration is disabled again and the link disappears after logout.
- Invited member changes its temporary password before entering the project workspace.
- Administrator disables/re-enables the member and resets its password; disabled sessions return to login and reset requires a new password.
- Project create, detail reload persistence, edit, archive, restore and name-confirmed delete.
- Entered HTML remains text, not executable markup.
- Project page fits a 390px mobile viewport without document-level horizontal overflow.
- Screenshots from these historical checks have been removed.

## Limitations

These are application and browser checks, not a penetration test or production-operating certification. Market Discovery is a manual guided workflow, not automated research or independent source verification. No real email, account-verification, MFA, SSO, external integrations or later lifecycle modules are included. Deployment prerequisites and recovery limitations are documented in `E:\businesscopilit\slate\README.md`.