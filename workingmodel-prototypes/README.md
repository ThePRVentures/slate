# Slate — internal workflow workspace prototype

A separate, detailed interactive prototype for **every Markdown file in `../workingmodel`**. The original Markdown files are not modified. Each application has seven distinct human-owned workspaces: **105 step-specific interfaces total**, not one generic form repeated 105 times.

## Professional workspace layout

Slate uses a compact internal-tool design: a slate navigation sidebar, white content surfaces, subtle gray dividers, muted blue accents, and consistent sans-serif typography. The 12px base font keeps information dense without oversized headings. Decorative paper textures, punched margins, tape, tilted elements and manga framing have been removed. The design is shared by all applications, specialized tools, the workflow directory and chart viewers.

**Each step opens on its final-form artifact overview**, not the editing tool:

- `#step-1` through `#step-7`: readable artifact pages with sections, records, calculations, drawings, notes and status.
- A small **Open creation tool ↗** / **Edit creation tool ↗** link opens the corresponding `#step-1/tool` route.
- **Save & view artifact** returns to the overview with the current draft rendered in the final layout.
- Drafts and stale work are explicitly marked as not approved. Approved pages show the recorded artifact and review stamp. Historical output remains available separately.
- Switching pages, following the return link, and using browser Back saves current tool input before navigation. Existing browser-local data is retained.

## Run

No npm install, framework, build step, database, API key or internet connection is required.

```powershell
python -m http.server 8080 --bind 127.0.0.1 --directory 'E:\businesscopilit\workingmodel-prototypes'
```

Open **http://localhost:8080/**. Keep the same hostname and port to retain browser-local progress. Stop the server with Ctrl+C. Opening HTML directly also renders the applications, but a local server is recommended because `file://` storage isolation varies between browsers.

## What is included

### 105 separate manual creation workspaces

Every `#step-N/tool` now includes its own execution contract, not a single tool shared at workflow level:

- **Required inputs:** the lifecycle entry plus the relevant earlier steps, including non-adjacent outputs. Each source lists exact field names and record columns, currently supplied values, missing information, revision, and source-step link.
- **Honest state:** missing, draft-only, stale, held, fictional entry, accepted and reference-only artifacts are distinct. A missing source never silently falls back to another workflow's data.
- **Special cross-workflow inputs:** Problem Discovery and Pain-Point Validation show the original Stage 4 pain register alongside customer evidence. Other browser workspaces are reference-only until accepted and must be checked for the same account/context.
- **Step-specific manual work plan:** all 441 playbook actions are available as local progress checkboxes inside the 105 tools, with the step's completion check and required externally supplied context.
- **Tools/websites for that step:** candidate external links with instructions, access/fallback information and what result to bring back. Account-specific links are not invented.
- **Manual result references:** save tool, document/record title, optional HTTP(S) URL and observed result/caveats. Draft entries persist, and saved references travel with approved artifacts and backups.
- **Reuse:** copy any displayed source into working notes, or use the existing record mapper with a new upstream-source selector to append records from a non-adjacent source.

The native artifact editor remains below these inputs and instructions. The overview still opens through the small creation-tool link; each of the 15 workflows has seven independently persisted tools.

External links open a separate tab; they do not connect accounts, transfer inputs, execute operations or verify a result. Input completeness is advisory alongside existing approval rules, so a fictional standalone run can still demonstrate a workflow. Checking manual actions is not proof of completion. This is still a browser-local prototype, not a secured production integration.

The application generator reads the hand-authored procedures/tool registry in `E:\businesscopilit\workingmodel-manual-playbooks\tools` and embeds them in the generated application files. Keep that sibling documentation folder when rebuilding; running the generated HTML requires no Python or access to the documentation folder.

### Field and output explanations

Every step output, structured field and record column has a small **?** help control in its overview and creation tool. Hover to read what it is and what it captures. Where useful, an illustrative example is shown separately from the definition.

- Keyboard: Tab to **?** to read its explanation; Enter/Space pins it and Escape dismisses it.
- Touch: tap **?** to open; tap again or outside to close.
- Help also appears in recorded output previews, cross-stage handoffs, calculated results and empty record schemas.
- The tooltip is positioned outside scrolling panels so it is not clipped by a table or card. It stays within the viewport and can be hovered for reading.
- Opening help does not edit a value, change workflow status or require unsaved work to be discarded.

Definitions live in `E:\businesscopilit\workingmodel-prototypes\tools\help_content.py`. The generator requires explicit explanations for all 280 field occurrences and 442 record-column occurrences across the 105 steps. Shared descriptions support historical artifacts without changing saved-state formats.

### Artifact creation tools — all 105 steps

The steps provide **16 kinds of working authoring UI**, explicitly mapped to their artifacts. They do not depend on a single generic editable table as the primary workspace:

| Artifact / task | Actual UI and interactions |
|---|---|
| Briefs, dossiers, proposals and final reports | Document studio with section outline, editable document pages, supporting records, draft preview and Markdown download |
| Meeting, discovery and demo notes | Multi-page notepad with independent topic pages, timestamp insertion, customer-quote prompts, action prompts and word counts |
| Market ideas, requirements, implementation and expansion | Card boards with group/category selectors, new groups, card creation, duplication and removal |
| Market research, company/contact sourcing and qualification evidence | Searchable evidence cards with the relevant source, claim, date and uncertainty fields |
| Segment, account, pain and option rankings | Numeric scorecards with bounded score inputs, explanations and live calculated comparison results |
| Fact checking, compliance, technical QA and approval | Review desks with per-record checkmarks, source context, findings and explicit separate approval |
| Search plans, interviews, outreach cadences and milestones | Ordered planners with move-up/down controls and task-specific owner/date/acceptance details |
| Identity merging, contradictions, validation and negotiation | Side-by-side comparison cards; company/contact merge preserves all conflicting values for a human to resolve |
| Process maps, architecture, stakeholder maps and context maps | Visual designer: create, edit, drag, position and delete nodes; connect nodes with labeled relationships; export standalone SVG |
| Demo prototype | Screen-and-action builder with editable screen content, explicit button links, clickable walkthrough, restart and branch navigation |
| Impact, deal value, effort, ROI and adoption | Formula-based calculation worksheets with live results and named scenario save/restore |
| Outreach copy | Message composer with live text preview; it does not send email |
| Meetings and send scheduling | Local date/time picker with timezone and readable scheduling card; it does not reserve a real calendar slot |
| Replies and engagement outcomes | Triage desk with the incoming context next to response classification and outcome records |
| MEDDICC / BANT | Qualification canvas with add-missing-dimensions action that retains existing answers when changing frameworks |
| Closing | Two explicit simulated-signature controls beside contract commitments and pending/signature statuses |

**Every tool uses the existing workflow state.** Editing a diagram or scenario invalidates downstream approvals just like editing a field. Drawings, prototype screens/actions, scenario snapshots and record reviews are included in approved artifacts, backups and handoffs. Old backups without tool data still load.

Use **Bring in upstream records** to select actual incoming rows and map their columns into the new artifact. Imports append rather than overwrite. Unmapped cells are deliberately left blank for the human to complete. Drawings created from rows contain nodes only: connections must be drawn explicitly rather than inventing relationships.

The incoming artifact is in an expandable drawer above the editor. A separate **working notepad** remains available in every step.

Coverage index: `E:\businesscopilit\workingmodel-prototypes\ARTIFACT-UI-COVERAGE.md`.
Each workflow folder also contains `ARTIFACT-UI.md` with its seven tools and specific instructions.

- **15 named subfolders**, matching the 15 source Markdown filenames.
- A runnable `index.html` in each folder and a searchable lifecycle launcher at the root.
- Step-specific fields, editable multi-row records, fictional examples, owner guidance, and activity instructions extracted from the complete source model.
- Visible **input → human activity → output** relationships. Each approved artifact carries its real entered values and rows to the following step, with input snapshots and lineage.
- Draft saving, local persistence, explicit review decisions, validation, output revisions, rework requests, and downstream invalidation when an earlier input changes. Existing downstream records are retained for review.
- A complete lifecycle handoff: publish all seven approved outputs, open the next application, and explicitly accept the handoff. The final delivery stage can route expansion back to Stage 4 or 5.
- Record-keeping for contacts/compliance, simulated outreach and replies, qualification, architecture, demonstration, commercial approvals/signatures, and delivery/adoption.
- Transparent calculators for weighted market scores, pain impact, expected deal value, contribution, delivery estimates, ROI, discount pricing, adoption, measured capacity value, and illustrative account health.
- JSON backup import/export, individual output downloads, printable output reports, and a local decision/revision history.
- Complete source-reference view retaining roles, triggers, inputs, handoffs, judgment calls, tools, quality checks, and future agent-conversion notes.
- **`flowchart.html`, `flowchart.svg`, and `flowchart.mmd` in every folder.** SVG diagrams are already rendered and work offline. Mermaid files are editable and show per-step approval gates, rework paths, hold/stop outcomes, and lifecycle returns.

## Explore a workflow

1. Open any application from the launcher.
2. Open the small **creation tool** link on Step 1. **Load fictional incoming brief**, or **Accept lifecycle handoff** if an earlier stage has published one.
3. Use **Load step example**, or enter your own dummy fields and records in the tool. Each step has a different domain-specific workspace and example.
4. Inspect the incoming artifact. It is the actual output of the preceding approved step, not an unrelated placeholder. Optionally copy its summary into working notes.
5. Edit data, add/remove records, inspect calculations, and consult the source-derived activity guide.
6. Choose a human decision, write a rationale, confirm the review checkbox, and use the step-specific approval button.
7. Choose **Save & view artifact** to return to the readable page, then continue through the seven steps. Draft work is allowed anywhere, but approval requires current upstream approval. Non-advancing decisions hold the process.
8. Open **Outputs & handoff**, export/print the report, then **Publish approved handoff**. Open the destination and accept it explicitly.
9. Use **Process map** or the standalone flowchart for branches and rework paths. Editing earlier work marks later approvals stale without deleting their records.

The prototype requires all displayed structured fields and record cells at approval time; use explicit “Unknown” / “Not applicable” where appropriate. Drafts can be incomplete. This is a deliberately simple demonstrator, not a production policy engine.

## The applications

| Stage | Application | Distinctive workspaces |
|---|---|---|
| 01 | Market Discovery | Strategy brief, idea board, segmentation, evidence desk, weighted comparison, skeptic review, tier decisions |
| 02 | Company Discovery | Search planner, candidate harvesting, entity resolution, enrichment, prioritization, verification, account queue |
| 03 | Company Research | Research plan, source library, dossier, contradiction resolution, relevance, fact-check, research handoff |
| 04 | Pain-Point Identification | Context canvas, hypothesis board, evidence matrix, impact calculator, priority matrix, challenge room, pain register |
| 05 | Opportunity Assessment | Opportunity framing, evidence, feasibility, commercial calculator, pursuit decision, optimism challenge, buying-context brief |
| 06 | Contact Discovery | Committee profiles, people sourcing, identity resolution, compliance gate, stakeholder map, freshness review, entry-point handoff |
| 07 | Customer Outreach | Sequence planner, personalization, message composer, approval, simulated send scheduler, reply triage, warm responder routing |
| 08 | Customer Engagement | Meeting goals, booking desk, rapport pack, briefing, conversation notebook, outcome assessment, relationship handoff |
| 09 | Problem Discovery | Interview plan, evidence notebook, current-state process map, requirements, gap priorities, understanding review, synthesis |
| 10 | Pain-Point Validation | Hypothesis pairing, support vs. contradiction, status verdict, quantification, confirmed-pain priority, anti-bias review, validation report |
| 11 | Opportunity Qualification | MEDDICC/BANT canvas, gap closure, evidence register, deal shaping, go/no-go, pressure-test, solution handoff |
| 12 | Solution Engineering | Brief, option explorer, architecture/data flow, cost estimates, trade-off scorecard, red-team review, design handoff |
| 13 | Solution Demonstration | Audience-specific demo plan, build checklist, QA, live-session notebook, feedback mapping, proof review, outcome report |
| 14 | Commercial Conversion | Deal file, value/ROI case, proposal, approval matrix, concession ledger, legal/margin gate, simulated signatures |
| 15 | Delivery & Relationship Management | Delivery/account plan, implementation streams, adoption cockpit, outcome measurement, account health, risk/expansion, renewal loop-back |

## Folder structure

```text
workingmodel-prototypes/
  index.html                     # Searchable launcher
  shared/
    styles.css                   # Responsive, accessible visual system
    app.js                       # Application views, persistence and interactions
    core.js                      # Pure state transitions, validation, calculations
    portal.js                    # Lifecycle launcher
    manifest.js                  # Generated application directory
  01-market-discovery-human-flow/
    index.html                   # Runnable dummy application
    workflow.js                  # Source-derived content + step-specific UI schema
    flowchart.html               # Standalone diagram viewer
    flowchart.svg                # Rendered, clickable vector workflow
    flowchart.mmd                # Editable Mermaid chart
    source.md                    # Complete source copy
    README.md                    # Per-application coverage and chart
  ...                            # One equivalent folder per source Markdown
  tools/
    catalog.py                   # 105 manually authored workspace contracts/examples
    build.py                     # Deterministic Markdown parser / artifact generator
  tests/
    core.test.cjs                # Node built-in test runner; no dependencies
    browser_smoke.py             # Live Edge browser/CDP validation
```

## Regenerate and test

The generated pages and diagrams are checked in and immediately runnable. Only regenerate if the source Markdown or catalog changes:

```powershell
python 'E:\businesscopilit\workingmodel-prototypes\tools\build.py'
node --test 'E:\businesscopilit\workingmodel-prototypes\tests\core.test.cjs'
node --test 'E:\businesscopilit\workingmodel-prototypes\tests\artifact-model.test.cjs'
node --test 'E:\businesscopilit\workingmodel-prototypes\tests\help.test.cjs'
node --test 'E:\businesscopilit\workingmodel-prototypes\tests\execution.test.cjs'
python 'E:\businesscopilit\workingmodel-prototypes\tests\browser_smoke.py'
```

The core suite uses Node's built-in modules. The browser suite uses an installed Microsoft Edge and the environment's existing Python `websocket-client` package; these are **test-only**, not application dependencies. Override `WORKFLOW_BROWSER` if the Chromium/Edge executable is elsewhere. It launches an isolated temporary browser profile and local server, drives all 105 step approvals through the UI, verifies handoffs, persistence, chart assets and mobile overflow, and writes ignored screenshots to `tests/artifacts/`.

## Deliberate limitations

- This is a **dummy frontend application suite**, not a production CRM, backend or authenticated service. It does not implement the separate Market-Discovery-only full-stack brief in `../prompt1.md`; the requested scope here is all 15 human working models.
- Every supplied company, person, source, message, observation and measurement is fictional. `.example` addresses are non-production. “Approved for simulation” is not legal approval, identity verification, consent, an electronic signature, or evidence of real work.
- There is no scraping, email delivery, calendar booking, recording, AI execution, real signature, payment, production deployment, or real customer-data ingestion. Human-entered records represent those activities for demonstration only.
- Browser storage is origin-specific and not encrypted. Do not enter confidential, personal, financial or production data. Clearing site data loses progress; export JSON backups. Avoid concurrent editing in multiple tabs.
- Data tables are editable demonstration records, not a normalized multi-entity production database. The interface makes calculations and data handoffs functional, but does not automatically research markets, deduplicate real identities or determine legal compliance.
- Evidence collection remains manual and explicitly labeled. Scores and forecasts illustrate reasoning; they are not automatically verified recommendations. Unknown customer facts must not be silently promoted to truth.
- Rework preserves prior artifact revisions, but this is not tamper-proof audit logging or role-based approval enforcement. Drafts in later steps retain their previous entries when upstream data changes and must be consciously reviewed rather than silently overwritten.
- Cross-stage handoffs are accepted snapshots. If a source changes or is reset, the receiver shows a stale-input warning and blocks further approval/publishing until a current handoff is accepted. Previously displayed historical artifacts remain available.
- The 15 folders share local UI/engine assets in `shared/`; keep the whole suite together when copying it. No CDN is used.
- Slate's product name and visual design do not change this prototype into a secured company deployment. Storage keys remain unchanged to preserve saved work; authentication and a server-side database are not provided.
- The visual designer is a lightweight node/connection editor, not a full CAD/Figma tool. The prototype builder creates local text-based screens and navigation, not deployed software or working backend integrations.
- Review checkmarks are cleared when records change and do not replace human approval. Merging preserves conflicting values with ` | ` instead of claiming automated identity verification. Scenario snapshots restore entered inputs/records, not external forecasts.