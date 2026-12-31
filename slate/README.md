# Slate — authentication and projects

A real, minimal **React + JavaScript** application with a Node.js server and SQLite database. The visual design uses quiet Notion-inspired typography, a light sidebar, simple document pages and restrained borders.

## Scope

- Log in, log out, persistent server-side sessions and optional public account creation.
- **One administrator**, bootstrapped from environment variables. No default or hardcoded credentials.
- Administrator can create member accounts, enable/disable accounts, set temporary passwords, and enable/disable public registration.
- Public registration starts **disabled**. The link is hidden and the server rejects registration while disabled.
- Everyone has the **same project permissions**: create, list, search, view, edit, archive/restore and delete shared projects. Account administration is the only extra capability for the admin.
- Admin-created/reset accounts must change the temporary password before using the workspace.
- Projects and account/settings data survive browser refresh, logout and server restart.
- **No discovery workflows, AI, contacts, outreach, billing or integrations in this release.**

## Start locally (Windows / PowerShell)

Requires Node.js 20.10+ and npm. No Python backend is needed.

Open `E:\businesscopilit\slate\.env` and set your administrator email/password there. Your existing local file has been preserved and is ignored by Git. For a fresh checkout without `.env`, copy `E:\businesscopilit\slate\.env.example` to `E:\businesscopilit\slate\.env` and fill in a unique 12–128 character password (the example deliberately leaves it blank).

```powershell
Set-Location 'E:\businesscopilit\slate'
npm install
npm run dev
```

Open **http://localhost:3000/** and sign in with the values in your `.env`. No terminal environment-variable assignments are needed.

Both `npm run dev` and `npm start` use Node's built-in `--env-file=.env` option; no dotenv library is required. Run these commands from the application folder. The file is required for these commands, even when an existing database no longer needs bootstrap credentials. Restart the server after editing it. Existing environment variables take precedence over the file; remove old terminal/session overrides if you previously set them.

Credentials are server-only: never prefix them with `VITE_`, which exposes variables to frontend builds. Keep `.env` private and never commit or share it. Its plaintext bootstrap password is sensitive even though the database stores only a password hash.

`npm run dev` serves React and the API from one Node process and one origin. Stop with Ctrl+C. The SQLite file is created at `E:\businesscopilit\slate\data\slate.sqlite3` (ignored by Git).

First-admin creation is idempotent: an existing admin/password is never changed on restart. Once created, the bootstrap variables are not required again. Removing the database would remove **all** accounts/projects/settings; it is not a normal password reset procedure.

After initialization, you can clear the bootstrap password in `.env` if you no longer need it. To change an existing admin's password, use **My account** while signed in—not `.env`.

For a built frontend without Vite development middleware:

```powershell
Set-Location 'E:\businesscopilit\slate'
npm run build
npm start
```

### Environment variables

| Variable | Use |
|---|---|
| `SLATE_ADMIN_EMAIL` | Initial administrator email, required only on a new database |
| `SLATE_ADMIN_PASSWORD` | Initial administrator password, required only on a new database |
| `SLATE_PORT` | Optional port; default 3000 |
| `SLATE_DATABASE` | Optional SQLite path; default `E:\businesscopilit\slate\data\slate.sqlite3` |
| `SLATE_COOKIE_SECURE` | Set `1` when serving through HTTPS; keep `0` for loopback HTTP development |
| `SLATE_ORIGIN` | Optional expected browser origin, e.g. `https://slate.example.com`, for mutating-request origin checks |
| `SLATE_BROWSER` | Optional Chromium/Edge executable path for browser tests |

Use the same hostname/port consistently. Localhost and 127.0.0.1 have separate cookie origins.

## First-run walkthrough

1. Sign in using the administrator credentials you supplied.
2. Open **Accounts & access** to create a member and set a temporary password. Share it through an approved secure channel; the application does not email it.
3. Members sign in and set their own password before entering the workspace.
4. To permit self-registration, enable **Public account creation**. New users receive the Member role regardless of any role supplied by a client. Disable it at any time; direct requests are blocked too.
5. Open **Projects → New project**, add name, description, objective, status and optional due date.
6. Open a project to view its details/activity or edit it. Project management offers archive and name-confirmed deletion. Restore by editing an archived project's status.

**All active accounts share all projects.** There are no private projects or department roles in this scope. Only expose public registration if you want anyone who can reach the app to join that shared workspace.

## Architecture

```text
slate/
  src/                  React JSX, API client, auth/admin/projects components, CSS
  server/
    index.js            Node startup (loopback listener)
    app.js              Same-origin JSON API and React asset serving
    database.js         SQLite schema/version and atomic administrator bootstrap
    security.js         scrypt password hashing, tokens, validation
  tests/                Node HTTP integration tests and Playwright browser smoke test
  data/                 Local SQLite database (ignored)
  dist/                 Production React build (ignored)
```

SQLite tables: `users`, `settings`, `sessions`, `attempts`, `projects`, `audit`, `schema_version`.

The backend uses Node's HTTP and crypto APIs, plus `better-sqlite3`; no browser-local data store is the source of truth. React is built/served by Vite. The previous in-progress Python implementation was replaced, not retained as a second server.

## Security implemented

- Passwords hashed using scrypt with random salts; no plaintext credentials in storage/logs/browser localStorage.
- Random opaque session cookie; only its SHA-256 hash is stored in SQLite. `HttpOnly`, `SameSite=Lax`, optional `Secure`.
- 12-hour authenticated session expiry; 1-hour anonymous CSRF session. Login rotates session/CSRF tokens. Logout invalidates the session server-side.
- CSRF token required for every write; cross-site browser requests rejected; optional configured-origin check.
- Authorization enforced by the server on all protected/admin endpoints, not only by hidden UI links.
- Disabled accounts and password changes/resets revoke existing sessions. Temporary-password accounts cannot access project APIs until changed.
- Persistent per-IP/per-identity attempt limits on login, registration and password changes. Forwarded IP headers are not trusted automatically.
- Input limits, parameterized SQL, database uniqueness/foreign keys and atomic mutations.
- Optimistic project versions prevent silent lost updates. A conflict keeps the React edit draft for reconciliation.
- CSP, clickjacking protection, nosniff, no-store responses and same-origin policy. No CDN resources.

## Test

```powershell
Set-Location 'E:\businesscopilit\slate'
npm test
npm run build
npm run test:browser
node tests/dev-smoke.js
```

Tests use isolated temporary databases, never the workspace database. The browser suite uses the installed Edge at its usual Windows path; `SLATE_BROWSER` can point to another supported Chromium executable. Playwright is test-only and does not require a browser download when Edge is installed.

## Deployment boundaries

This is functional software, not the earlier static dummy suite, but it is not a fully operated internet service. Before exposing it publicly:

- Use HTTPS with `SLATE_COOKIE_SECURE=1`, a configured trusted origin and a maintained reverse proxy/process manager. The included server binds to loopback intentionally.
- Secure the database directory and environment variables, back up SQLite consistently (including WAL considerations), and establish retention/restore procedures.
- Put a suitable edge-level rate limit in front of the application. Avoid multiple independently configured database replicas; a single local SQLite instance is the intended initial topology.
- No email verification, SMTP invitations, MFA or self-service recovery emails are implemented. Admin resets member passwords; admin uses My account for its own password. Administrator lockout recovery requires an operator procedure, not a public backdoor.
- Audit entries are application history, not a tamper-proof compliance log. Sessions/settings are durable but there is no enterprise SSO or tenant isolation.
- Do not enable public registration unless sharing every project with those new accounts is appropriate.

The original `E:\businesscopilit\workingmodel`, documentation and prototypes remain separate and unchanged by this application.