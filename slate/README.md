# Slate — projects & Market Discovery

A real, minimal **React + JavaScript** application with a Node.js server and SQLite database. The visual design uses quiet Notion-inspired typography, a light sidebar, simple document pages and restrained borders.

**Agent guides:** `E:\businesscopilit\slate\AGENTS.md` explains the reusable memory-backed interviews. `E:\businesscopilit\slate\AGENT-WEB-TOOLS.md` describes researched alternatives for internet access after removal of the embedded browser.

## Scope

- Log in, log out, persistent server-side sessions and optional public account creation.
- **One administrator**, bootstrapped from environment variables. No default or hardcoded credentials.
- Administrator can create member accounts, enable/disable accounts, set temporary passwords, and enable/disable public registration.
- Public registration starts **disabled**. The link is hidden and the server rejects registration while disabled.
- Everyone has the **same project permissions**: create, list, search, view, edit, archive/restore and delete shared projects. Account administration is the only extra capability for the admin.
- Admin-created/reset accounts must change the temporary password before using the workspace.
- Projects and account/settings data survive browser refresh, logout and server restart.
- **Market Discovery:** a seven-step guided workbench with shared drafts, source-linked research, scoring, review and a target brief. Step 1 has optional AI-assisted field interviews. No embedded browser, live web-search integration, unattended research or later lifecycle modules.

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

Use the same hostname/port consistently. Localhost and 127.0.0.1 have separate cookie origins.

## First-run walkthrough

1. Sign in using the administrator credentials you supplied.
2. Open **Accounts & access** to create a member and set a temporary password. Share it through an approved secure channel; the application does not email it.
3. Members sign in and set their own password before entering the workspace.
4. To permit self-registration, enable **Public account creation**. New users receive the Member role regardless of any role supplied by a client. Disable it at any time; direct requests are blocked too.
5. Open **Projects → New project**, add name and description. Project objective, status and due-date inputs have been removed.
6. Open **Market Discovery** inside the project. Work through the seven tools below; save drafts explicitly.
7. Project management offers archive, restore and name-confirmed deletion. Deletion also removes that project's discovery records.

## Market Discovery workbench


**Step 1 includes AI Assist:** each Brief canvas field opens a private, resumable chat. It automatically uses current brief answers, reads relevant saved project records and shows activity and concise decision summaries—no context selection or approval checkbox. Sending a message shares relevant data with configured external AI providers. External research remains human-operated. Review and Apply suggestions, then Save draft. See `E:\businesscopilit\slate\AGENTS.md` for privacy, memory retention, limits and the agent API. Other substeps remain manual.

### Long content

Unsaved Market Discovery fields are highlighted in amber with an **Unsaved** label in View and Edit modes. This includes applied AI suggestions, manual edits, linked selections, weights, reviews and decisions. New/changed records are marked, and removed saved records appear in an unsaved-removals list. Markers compare against the last saved version and clear after a successful save, discard or reverting a value; a failed save leaves them visible. Unsaved assistant chat text is separate from project-field changes.

Long descriptions and read-only field values use a short preview with **More**, opening a full-content dialog with its own scrollbar. Activity, project/account lists, discovery collections, ranking tables, linked-record pickers, input context and the hierarchy have bounded scroll areas with **View more / View less** when needed. Expanding a list preserves mounted inputs and drafts; no data is shortened in storage or exports. Textareas scroll internally and cannot be resized beyond the workspace height limit. Dialogs support Escape, a Close button and focus restoration. Activity shows the latest 40 entries supplied by the existing API; View more expands that loaded list, not older server history.

Substeps open in **View** mode. The View/Edit controls sit alongside the title and step metadata. When an edited discovery draft would be left (substep, summary, project link, logout, or in-app browser history), a dialog offers **Save & continue**, **Discard changes**, or **Stay**. Failed saves keep the dialog and draft open. Closing/reloading the browser tab uses the browser's native unsaved-changes warning; browsers do not permit a custom save dialog or reliable asynchronous saving while a tab is closing. Cancel that warning, save inside Slate, then close the tab.

When a project is open, the main sidebar shows its name and all **15 expandable lifecycle stages**, each with its substeps. Market Discovery opens by default and highlights the current tool (or the first incomplete substep on the project overview). Its substeps navigate directly to the workbench and preserve unsaved drafts when switching tools. Stages 2–15 are roadmap outlines marked **Planned · not available yet**; they do not pretend to be implemented tools. The project navigation scrolls independently on desktop and is height-limited on mobile.

The steps follow `E:\businesscopilit\workingmodel-manual-playbooks\condensed-workflows\01-market-discovery-manual-guide.md`:

1. **Kickoff & briefing — Brief canvas:** offering, buyer, goal, geography, deal size, constraints, exclusions, source references and lead review.
2. **Brainstorm — Opportunity board:** candidate cards with angles, relevance and source URLs. Research and source entry are manual.
3. **Cluster — Segment builder:** link originating ideas, define membership and exclusions, and record a practical find method.
4. **Research — Evidence notebook:** size, demand, trends and alternatives; source quotes, dates, population scope, estimates/proxies, confidence and gaps.
5. **Compare — Weighted scorecard:** seven consistent criteria, 1–5 ratings, reasons and supporting evidence. Weights must total 100. Missing evidence yields an incomplete ranking. A local sensitivity sandbox compares another weight mix without changing saved results.
6. **Challenge — Review desk:** per-segment review notes and objections with severity, owner, required evidence and linked resolutions. Unresolved high-severity objections block completion.
7. **Commit — Decision & target brief:** A/B/C tiers, reasons, reconsideration conditions, hard filters, exclusions, queries, decision maker and handoff recipient.

Click **Market Discovery** in the project sidebar to open the whole-stage summary: the seven-substep hierarchy, segment → idea/evidence/challenge relationships and the assembled decision brief. Click a substep to show only its tool, **ⓘ teaching panels**, relevant upstream input context and quality checks. There are no Workbench/Hierarchy/Outputs tabs or live-output side panel. Switching between the summary and substeps preserves unsaved drafts. Exports on the summary download a Markdown brief or JSON workspace snapshot (including unsaved edits); JSON import is not implemented.

Incomplete steps can be saved as drafts. Completion is sequential and checked on the server. A completed step becomes read-only: Edit, Save and Complete are disabled, and Brief Assist cannot change it. Choose **Reopen step** to edit again; a confirmation explains that later completed steps also reopen for review. All answers are retained, earlier steps stay locked, and the selected step switches to Edit mode. Save your edits and complete the reopened steps again in order. Reopening is version-checked and audited; it never saves field edits implicitly. The API rejects edits to completed step data and repeated completion, including from other tabs or modified clients. Concurrent edits return a conflict without discarding the local draft: export it before loading the latest version. There is no autosave, automatic merge, or full historical snapshot store; saved edits have audit events. Existing projects/accounts remain intact; the discovery table is added automatically on server startup. Legacy status/date columns remain for compatibility but are not project form parameters.

Research remains **source-based and human-reviewed**. The embedded research browser has been removed, and replacement web tools are not yet connected. Source quality and commercial judgment require human verification; a passed completeness check does not prove a market claim. Slate does not bypass paywalls, email the handoff, or implement Company Discovery. Anonymous and temporary-password sessions cannot access the workbench; all active workspace members share project permissions.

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
  tests/                Node unit/API tests, shared fixtures and HTTP development smoke check
  data/                 Local SQLite database (ignored)
  dist/                 Production React build (ignored)
```

SQLite tables: `users`, `settings`, `sessions`, `attempts`, `projects`, `discovery`, `audit`, `agent_sessions`, `agent_turns`, `agent_applications`, `schema_version`.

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
node tests/dev-smoke.js
```

Tests use isolated temporary databases, never the workspace database. Unit/API tests and the development-server HTTP smoke check are retained. Browser UI tests and their Playwright dependency have been removed; UI interactions now require manual verification.

## Deployment boundaries

This is functional software, not the earlier static dummy suite, but it is not a fully operated internet service. Before exposing it publicly:

- Use HTTPS with `SLATE_COOKIE_SECURE=1`, a configured trusted origin and a maintained reverse proxy/process manager. The included server binds to loopback intentionally.
- Secure the database directory and environment variables, back up SQLite consistently (including WAL considerations), and establish retention/restore procedures.
- Put a suitable edge-level rate limit in front of the application. Avoid multiple independently configured database replicas; a single local SQLite instance is the intended initial topology.
- No email verification, SMTP invitations, MFA or self-service recovery emails are implemented. Admin resets member passwords; admin uses My account for its own password. Administrator lockout recovery requires an operator procedure, not a public backdoor.
- Audit entries are application history, not a tamper-proof compliance log. Sessions/settings are durable but there is no enterprise SSO or tenant isolation.
- Do not enable public registration unless sharing every project with those new accounts is appropriate.

The original `E:\businesscopilit\workingmodel`, documentation and prototypes remain separate and unchanged by this application.
