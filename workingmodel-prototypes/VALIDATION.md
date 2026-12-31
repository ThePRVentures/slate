# Validation results

Validated on 2026-12-27 in the supplied Windows environment.

## Automated business-rule tests

Command: `node --test 'E:\businesscopilit\workingmodel-prototypes\tests\core.test.cjs'`

**72 tests passed; 0 failed** across `E:\businesscopilit\workingmodel-prototypes\tests\core.test.cjs`, `E:\businesscopilit\workingmodel-prototypes\tests\artifact-model.test.cjs`, `E:\businesscopilit\workingmodel-prototypes\tests\help.test.cjs` and `E:\businesscopilit\workingmodel-prototypes\tests\execution.test.cjs`. Coverage includes:

- All 15 source documents retained (normalizing Windows line endings for comparison).
- 105 distinct step workspace contracts with complete input/output/owner guidance.
- All seven example outputs approve in each application.
- Actual field values and rows are passed through input snapshots and lineage.
- Complete seven-artifact lifecycle bundles and cross-stage progression.
- Missing inputs, unfinished records and missing reviews cannot auto-approve.
- Upstream edits invalidate downstream approvals without deleting their records.
- Previous output revisions are retained after reapproval.
- Weighted scores, impact costs, expected deal revenue, risk-adjusted contribution, delivery cost, discount pricing, adoption and realized capacity calculations.
- Contact compliance/suppression; opt-out and non-interested response handling.
- Disqualified engagements and rejected pains cannot advance.
- Confirmed meeting and passing rehearsal QA requirements.
- Concession reapproval, final internal approval and both simulated signatures.
- Rejection of incompatible or malformed backup structures.
- Explicit editor assignments for all 105 artifacts using 16 working UI types.
- Explicit help definitions for all 105 outputs, 280 field occurrences and 442 record-column occurrences. Build-time checks reject missing definitions; the shared help index matches every workflow definition.
- Diagram validation, node deletion with edge cleanup, duplicate/self-edge rejection, SVG escaping and full artifact propagation.
- Actual upstream record mapping, conflict-preserving merges, legacy backup compatibility and review-check invalidation.
- 105 distinct execution contracts with 441 playbook actions, per-step tools and explicit earlier-step/lifecycle dependencies.
- Dependency states distinguish missing/draft/stale/approved/accepted/example/reference-only inputs, including incomplete field/column values and Stage 4 hypotheses for Stages 9–10.
- Manual result references are validated, saved in artifacts/backups and invalidate downstream approvals; legacy states without manual records still load.

## Live browser tests

Command: `python 'E:\businesscopilit\workingmodel-prototypes\tests\browser_smoke.py'`

**Passed in installed headless Microsoft Edge via its DevTools protocol.**

- Launcher renders 15 applications and search filters correctly.
- All **105 step approvals** completed through the actual UI.
- All 15 applications publish their final handoff; subsequent applications explicitly accept the preceding stage's actual bundle.
- Empty approvals produce visible validation errors.
- State persists across full page reloads.
- Every application serves SVG, HTML and Mermaid charts, source Markdown and README successfully.
- All SVG charts parse as valid XML; Mermaid source contains every expected step/gate.
- Overview, process map, reports, source reference and history render.
- Record addition/removal and rework controls work.
- Editing upstream work invalidates later approvals; stale lifecycle inputs block approval.
- User-entered HTML remains text rather than executing.
- Outreach opt-out visibly stops the sequence.
- Pending simulated signatures block delivery handoff.
- Mobile workspace fits a 390px viewport without document-level horizontal overflow.
- **No captured JavaScript runtime exceptions.**
- Specialist browser interactions: document editing/preview, mapped upstream import, group/card moves, notebook page persistence and timestamp/quote insertion, evidence search, identity merge, scenario save/restore, canvas drag plus inspector edits, connection creation/deletion, clickable prototype navigation, schedule picker, live message preview, MEDDICC/BANT dimension creation, review checks and simulated sign-off.
- Mobile containment checks for the designer, card board, notebook and message composer at 390px width.
- All 105 steps open with a read-only, final-form artifact overview and a small link to the separate creation tool. Each approval is then displayed on its artifact page with an approval stamp.
- Immediate tool-to-overview navigation preserves draft edits without granting approval. Browser Back/Forward saves and restores tool content; the compact Slate theme uses a 12px root font.
- Slate branding is checked on the directory and all 15 workflows. The browser verifies that the body, sidebar and artifact overview have no paper background textures and that artifact text uses sans-serif typography.
- Every overview field and record column (including empty schemas) and every populated tool field/record control is checked for a question-mark help control across all 105 steps.
- Live help tests cover pointer hover, moving into the tooltip, Escape dismissal, keyboard focus and descriptions, Enter, tap, outside click, route change, HTML escaping, unchanged field/history state and viewport bounds at 390px.
- Every creation tool is checked for its unique execution ID, expected input-source count, action count and external-tool list across all 105 steps.
- Live execution checks cover non-adjacent input copying/mapping, manual reference drafts surviving reload, per-step isolation, final-form references, unsafe URL rejection, external link isolation and mobile layout.

Screenshots are written to the ignored local folder `E:\businesscopilit\workingmodel-prototypes\tests\artifacts` (portal, desktop workspace and mobile workspace).

The specialist designer screenshot is `E:\businesscopilit\workingmodel-prototypes\tests\artifacts\artifact-design.png`. The live specialist checks are implemented in `E:\businesscopilit\workingmodel-prototypes\tests\editor_browser_checks.py` and called by the main browser test.

## Additional checks and limits

- Shared JavaScript passes `node --check`; Python test script passes compilation.
- Original files in `E:\businesscopilit\workingmodel` and `E:\businesscopilit\businessflow` remain unmodified.
- The existing Selenium driver did not match the installed browser. The successful live suite uses Edge's DevTools protocol directly and does not require a driver download.
- SVG diagrams were validated and served live. Mermaid text is provided for editing; an external Mermaid renderer was not installed or executed.
- JSON backup structure validation is automated; native download/save dialogs and the operating-system print dialog were not automated.
- These checks validate a frontend demonstration, not real integrations, authentication, legal compliance or production deployments.