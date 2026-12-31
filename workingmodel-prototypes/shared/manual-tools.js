window.SLATE_TOOLS = {
  "docs": {
    "id": "docs",
    "name": "Google Docs / approved document editor",
    "url": "https://docs.google.com/",
    "use": "Create a shared document, use headings and comments, then freeze a dated version for review.",
    "access": "Google account and organization sharing policy required. Offline fallback: LibreOffice Writer or an approved Markdown editor.",
    "returns": "Document URL and version; PDF for review, DOCX/ODT/Markdown for continued editing.",
    "mode": "Native Slate document + external link/import"
  },
  "sheets": {
    "id": "sheets",
    "name": "Google Sheets / approved spreadsheet",
    "url": "https://sheets.google.com/",
    "use": "Enter one entity per row, filter, sort, calculate formulas and compare scenarios without hiding the input assumptions.",
    "access": "Account required for the hosted tool. Offline fallback: LibreOffice Calc or licensed Excel. CSV loses formulas and comments.",
    "returns": "Workbook link plus dated CSV/XLSX export; retain formula definitions and source references.",
    "mode": "Native grid/calculator + CSV mapping"
  },
  "board": {
    "id": "board",
    "name": "Miro / physical whiteboard",
    "url": "https://miro.com/",
    "use": "Create one card per idea, group related cards, annotate alternatives and document the reason for moving or merging them.",
    "access": "Account and plan may limit collaboration/export. A physical board with transcribed notes works without a subscription.",
    "returns": "Board link and image/PDF snapshot; transcribe final cards into structured rows with stable IDs.",
    "mode": "Native Slate board + external board reference"
  },
  "search": {
    "id": "search",
    "name": "Google Search",
    "url": "https://www.google.com/",
    "use": "Run the written query, inspect the original result page and refine terms/date/region filters; never cite a search snippet as the full source.",
    "access": "Public search varies by locale, availability and personalization. Alternative: approved search engine or direct directory browsing.",
    "returns": "Query text, search date, original URL, publisher, page title and relevant excerpt.",
    "mode": "External launch + manual evidence capture"
  },
  "stats": {
    "id": "stats",
    "name": "Eurostat / relevant official statistics portal",
    "url": "https://ec.europa.eu/eurostat/",
    "use": "Find the relevant business dataset, choose year, geography and industry classification, and record units before downloading.",
    "access": "Use the official statistical agency for the relevant country; small segments may not match published classifications.",
    "returns": "Dataset/table ID, release date, selected filters, units and downloaded table.",
    "mode": "External launch + dataset reference/import"
  },
  "reports": {
    "id": "reports",
    "name": "Statista / IBISWorld",
    "url": "https://www.statista.com/",
    "use": "Read licensed market reports and compare their population, timeframe and methodology to the target segment.",
    "access": "Many reports require paid access. IBISWorld alternative: https://www.ibisworld.com/. Fallback: public statistics and association reports; mark unavailable evidence.",
    "returns": "Report title, publisher, publication date, page/table reference and permitted excerpt; not unauthorized report redistribution.",
    "mode": "External launch + citation, subject to licensing"
  },
  "linkedin": {
    "id": "linkedin",
    "name": "LinkedIn / Sales Navigator where licensed",
    "url": "https://www.linkedin.com/",
    "use": "Search companies or people manually; inspect account affiliation, role dates and public professional context.",
    "access": "Sign-in, subscription and visibility limits vary. No scraping, access circumvention or assumption that a visible profile grants contact permission.",
    "returns": "Profile/company URL, observed role, access date and relevance note; minimize copied personal data.",
    "mode": "External launch + manual reference capture"
  },
  "crunchbase": {
    "id": "crunchbase",
    "name": "Crunchbase",
    "url": "https://www.crunchbase.com/",
    "use": "Use available company filters, open the matching profile and check the date and provenance of funding/company facts.",
    "access": "Advanced filters/exports may require a paid account. Fallback: company website and public registries.",
    "returns": "Permitted profile URL/export, profile date and fact-level references.",
    "mode": "External launch + licensed import only"
  },
  "registry": {
    "id": "registry",
    "name": "Companies House / local official company register",
    "url": "https://find-and-update.company-information.service.gov.uk/",
    "use": "Search the legal name or registration number and inspect company status, registered office and filings.",
    "access": "Companies House covers UK entities, not all Europe. Select the relevant national register elsewhere; filing presence alone does not prove current operations.",
    "returns": "Jurisdiction, registration number, canonical legal name, status, filing date and source URL.",
    "mode": "External launch + entity identifiers"
  },
  "website": {
    "id": "website",
    "name": "Target company website and careers/investor pages",
    "url": null,
    "use": "Open the verified company domain, navigate to products, about, leadership, careers and investor pages and record facts in context.",
    "access": "Account-specific URL must come from the approved company record. Do not invent a domain or bypass restricted content.",
    "returns": "Exact page URL, title, accessed/published dates, quotation and fact-versus-inference label.",
    "mode": "Per-account external link + evidence capture"
  },
  "directory": {
    "id": "directory",
    "name": "Industry association / trade-event directory",
    "url": null,
    "use": "Use the association member list, exhibitor directory or permitted attendee list to find in-segment accounts.",
    "access": "Choose a relevant directory URL for the industry; some lists are member-only. Attendee identity does not imply contact consent.",
    "returns": "Directory URL/edition, applied criteria and company-to-source references.",
    "mode": "Configurable source link + manual import"
  },
  "reviews": {
    "id": "reviews",
    "name": "Glassdoor / relevant customer-review site",
    "url": "https://www.glassdoor.com/",
    "use": "Read relevant dated reviews and record claims cautiously, preserving whether they are anonymous and whether corroboration exists.",
    "access": "Access and terms vary. Alternative: public customer forums or approved first-party feedback. Never treat one anonymous review as confirmed company-wide fact.",
    "returns": "URL, review date, short permitted excerpt, reliability assessment and contradictory evidence.",
    "mode": "External launch + qualified citation"
  },
  "builtwith": {
    "id": "builtwith",
    "name": "BuiltWith",
    "url": "https://builtwith.com/",
    "use": "Look up the official domain and inspect detected public-web technologies; compare findings with careers or technical documentation.",
    "access": "Reports/features may be paid. Detection of website technology does not establish the internal ERP or all enterprise systems.",
    "returns": "Lookup URL/date, detected technology and explicit inference limits.",
    "mode": "External launch + manually reviewed signals"
  },
  "filings": {
    "id": "filings",
    "name": "SEC EDGAR / issuer investor-relations filings",
    "url": "https://www.sec.gov/edgar/search/",
    "use": "Open the applicable filing and locate the exact reporting period, table or passage relevant to the company.",
    "access": "EDGAR mainly covers SEC filers. Otherwise use the correct national register or issuer reports; pay attention to legal entity and period.",
    "returns": "Filing accession/reference, period, section/page, currency/units and URL.",
    "mode": "External launch + filing citation"
  },
  "crm": {
    "id": "crm",
    "name": "Existing approved CRM (example: HubSpot)",
    "url": "https://www.hubspot.com/products/crm",
    "use": "Open the correct account/contact/deal, inspect prior activity, record structured facts and update stage only after the applicable decision.",
    "access": "Requires the company tenant and authorized seat; production CRM may instead be Salesforce or another approved system.",
    "returns": "Tenant record link, external record ID, fields changed, actor and timestamp; permitted CSV export.",
    "mode": "Manual link-first; authenticated connector later"
  },
  "mail": {
    "id": "mail",
    "name": "Approved work email client (example: Outlook)",
    "url": "https://outlook.office.com/",
    "use": "Prepare a draft or reply, check addresses/attachments and send only after the human approves the exact content.",
    "access": "Requires an authorized mailbox. Alternative: approved Gmail tenant. Use synthetic recipients for tests, not guessed real addresses.",
    "returns": "Message/thread ID, recipient, final copy/version, sent time/timezone and recorded reply.",
    "mode": "Manual send outside Slate initially; gated OAuth connector later"
  },
  "calendar": {
    "id": "calendar",
    "name": "Approved shared calendar",
    "url": "https://calendar.google.com/",
    "use": "Compare participant availability, create/update an event with timezone, agenda and meeting link, and inspect RSVP responses.",
    "access": "Account and calendar permissions needed. Alternative: Outlook Calendar; reschedules must update the original event.",
    "returns": "Event ID/link, timezone, attendees, RSVP state, scheduled time and cancellation/reschedule history.",
    "mode": "Manual link-first; scoped calendar connector later"
  },
  "booking": {
    "id": "booking",
    "name": "Calendly or approved scheduling page",
    "url": "https://calendly.com/",
    "use": "Configure a meeting type, duration, buffers and timezone-aware availability; share the permitted scheduling link.",
    "access": "Account/plan limits vary. Fallback: propose times manually using email and calendar.",
    "returns": "Booking link, confirmed event reference and actual attendee response.",
    "mode": "External link + confirmation capture"
  },
  "meeting": {
    "id": "meeting",
    "name": "Microsoft Teams / approved video meeting tool",
    "url": "https://www.microsoft.com/microsoft-teams",
    "use": "Join the scheduled meeting, share the agenda/screen and take notes. Record or transcribe only with the required permission.",
    "access": "Tenant/license and host settings vary. Alternative: approved Zoom or Google Meet; notes-only is a valid fallback.",
    "returns": "Meeting ID/time, attendee roles, consent record, approved transcript/recording reference and notes.",
    "mode": "Meeting deep-link + restricted transcript ingestion later"
  },
  "storage": {
    "id": "storage",
    "name": "Approved document repository (example: SharePoint)",
    "url": "https://www.microsoft.com/microsoft-365/sharepoint/collaboration",
    "use": "Save artifacts in the account workspace, set access to named groups, version documents and share references rather than uncontrolled copies.",
    "access": "Use an existing governed tenant or approved local repository; never put confidential customer data into an unapproved public share.",
    "returns": "Stable document ID/link, version, owner, access level and retention category.",
    "mode": "Secure attachment store required before real data"
  },
  "verify": {
    "id": "verify",
    "name": "Hunter Email Verifier",
    "url": "https://hunter.io/email-verifier",
    "use": "Enter an appropriately sourced business address and inspect the returned validity/accept-all/unknown result without sending a test message.",
    "access": "Quota/account/plan limits may apply. A deliverable result is neither consent nor proof of identity; uncertain results require human review.",
    "returns": "Address reference, check time, provider result and limitations, separate from compliance approval.",
    "mode": "External verification first; scoped API adapter later"
  },
  "privacy": {
    "id": "privacy",
    "name": "ICO direct-marketing guidance / applicable local regulator",
    "url": "https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/",
    "use": "Have the authorized reviewer check the applicable jurisdiction, channel, purpose, notice, basis and suppression policy before contact.",
    "access": "UK guidance is not a universal legal rule. Follow local counsel and organization policy; do not rely on a tool or generated text as legal approval.",
    "returns": "Policy/jurisdiction reference, reviewer, basis/permission evidence, restrictions and suppression outcome.",
    "mode": "Native compliance gate with evidence and permissions"
  },
  "sequencer": {
    "id": "sequencer",
    "name": "Approved outreach sequencer (example: Outreach)",
    "url": "https://www.outreach.io/",
    "use": "Set up permitted contacts and reviewed touches, preview timing and stop rules, and monitor replies/opt-outs against the connected mailbox.",
    "access": "Paid tenant/mailbox integration typically required. Fallback: human-managed calendar reminders and email drafts. Never bulk-send unreviewed contacts.",
    "returns": "Sequence/contact IDs, enrolled state, send events, reply and suppression events with timestamps.",
    "mode": "Manual launch first; stop-event synchronization before automated sends"
  },
  "draw": {
    "id": "draw",
    "name": "draw.io / diagrams.net",
    "url": "https://app.diagrams.net/",
    "use": "Add labeled nodes/swimlanes and directed connectors, then save the editable diagram and export a review image.",
    "access": "Browser or desktop option. Select company-approved storage. Official https://www.diagrams.net/ was reviewed for diagram/export capabilities.",
    "returns": "Editable .drawio source and SVG/PNG/PDF preview plus requirement/source links.",
    "mode": "Native lightweight canvas; optional approved embed or import after review"
  },
  "figma": {
    "id": "figma",
    "name": "Figma",
    "url": "https://www.figma.com/",
    "use": "Build screen frames, connect interaction targets, add realistic states and run a click-through with the intended audience path.",
    "access": "Account/plan/share restrictions apply. Fallback: Slate text-screen prototype or linked slides; a click-through is not a functioning backend.",
    "returns": "Prototype/design URL, version, screen/interaction map and permitted exports.",
    "mode": "External launch + preview link; supported embed only after permission check"
  },
  "slides": {
    "id": "slides",
    "name": "Google Slides / approved presentation tool",
    "url": "https://slides.google.com/",
    "use": "Create a short audience-specific deck and presenter notes; align each proof slide with a requirement and test evidence.",
    "access": "Account required; alternative licensed PowerPoint or local LibreOffice Impress.",
    "returns": "Deck link/version, PDF export and talk-track notes.",
    "mode": "Native runbook + external deck reference"
  },
  "code": {
    "id": "code",
    "name": "VS Code / approved development environment",
    "url": "https://code.visualstudio.com/",
    "use": "Edit and run the implementation in an isolated development environment using the actual project stack and approved credentials.",
    "access": "Requires a configured repository/runtime and developer expertise. Slate cannot manufacture a working solution from a note.",
    "returns": "Commit/reference, build instructions, configuration assumptions and reproducible test output with secrets removed.",
    "mode": "External development task; never arbitrary code execution in browser prototype"
  },
  "git": {
    "id": "git",
    "name": "Approved Git repository (example: GitHub)",
    "url": "https://github.com/",
    "use": "Create a branch, commit reviewed changes, open a pull request and record review/build status before merging or releasing.",
    "access": "Private repository membership and organization policy required. Alternative: GitLab/Azure DevOps or local Git.",
    "returns": "Repository/commit/PR URLs, review decisions, version and pipeline run IDs.",
    "mode": "Read-only links initially; least-privilege repository adapter later"
  },
  "api": {
    "id": "api",
    "name": "Postman API Client",
    "url": "https://www.postman.com/product/api-client/",
    "use": "Configure a request method, endpoint, auth and synthetic payload; send in a sandbox and inspect status, body and timing; save test assertions.",
    "access": "Desktop/lightweight/browser operation varies. Browser-local endpoints may require a permitted local agent. Protect secrets; no production writes without authorization.",
    "returns": "Sanitized collection, environment variable names without secrets, responses and test/run results.",
    "mode": "External test execution + sanitized result import"
  },
  "issues": {
    "id": "issues",
    "name": "Jira / approved project tracker",
    "url": "https://www.atlassian.com/software/jira",
    "use": "Create tasks/test defects, attach acceptance criteria, assign owners/dates, link blockers and record status with evidence.",
    "access": "Tenant/account and project permissions required. Fallback: spreadsheet action log.",
    "returns": "Issue/project ID, owner, due date, status history and evidence/acceptance links.",
    "mode": "Native tasks first; optional connector with conflict handling"
  },
  "cost": {
    "id": "cost",
    "name": "Official vendor price list / calculator",
    "url": null,
    "use": "Enter the estimated workload and region into the relevant vendor calculator; retain assumptions, exclusions, currency and retrieval date.",
    "access": "Choose the actual vendor for the proposed design, e.g. https://calculator.aws/ or https://azure.microsoft.com/pricing/calculator/. Estimates are not a contract quote.",
    "returns": "Calculator permalink or export, usage assumptions, rates, currency, taxes/exclusions and date.",
    "mode": "Configurable calculator link + versioned estimate inputs"
  },
  "esign": {
    "id": "esign",
    "name": "Docusign eSignature / approved signature provider",
    "url": "https://www.docusign.com/products/electronic-signature",
    "use": "Upload the approved final version, verify recipients/order, place required fields, send, then inspect completion for every required signer.",
    "access": "Authorized sender tenant/plan required. Use approved signing policy and provider evidence; local checkboxes cannot execute a contract.",
    "returns": "Envelope/document ID, completed executed copy, completion certificate/audit evidence, signer states and timestamp.",
    "mode": "External execution first; verified provider events and gated connector later"
  },
  "redline": {
    "id": "redline",
    "name": "Microsoft Word tracked changes / approved contract editor",
    "url": "https://www.microsoft.com/microsoft-365/word",
    "use": "Compare versions, mark insertions/deletions, respond to clause comments and accept changes only after the responsible reviewer authorizes them.",
    "access": "License/tenant may be required. Alternative: approved editor with tracked changes. Do not flatten redlines before review.",
    "returns": "Redlined version, clean proposed version, clause/change ledger and review decision references.",
    "mode": "Native concession log + actual document/version storage"
  },
  "analytics": {
    "id": "analytics",
    "name": "Product analytics (example: Mixpanel)",
    "url": "https://mixpanel.com/",
    "use": "Use approved customer instrumentation to filter account/cohort, timeframe and success events; inspect denominators and export results.",
    "access": "A tenant with real instrumentation is required. Fallback: approved application audit logs and a manually calculated usage report.",
    "returns": "Query/dashboard link, event definitions, period, cohort, denominator and aggregate CSV.",
    "mode": "Native metric definitions + read-only aggregate ingestion later"
  },
  "bi": {
    "id": "bi",
    "name": "Power BI / approved reporting tool",
    "url": "https://www.microsoft.com/power-platform/products/power-bi",
    "use": "Load approved extracts, reconcile units/cohorts, calculate baseline/current metrics and publish a reviewed report.",
    "access": "License/data permissions vary. Fallback: spreadsheet on governed aggregate exports; do not copy unrestricted warehouse credentials into Slate.",
    "returns": "Dataset/query ID, parameters, period, aggregation method, result table and dashboard link.",
    "mode": "Read-only data references; governed query adapter later"
  },
  "support": {
    "id": "support",
    "name": "Zendesk / approved support desk",
    "url": "https://www.zendesk.com/",
    "use": "Inspect account tickets, severity, SLA status, age and recurrence; assign/escalate issues through the approved support process.",
    "access": "Requires support tenant access. Alternative: current service desk or a controlled issue register.",
    "returns": "Ticket IDs, severity, owner, dates, resolution history and account linkage.",
    "mode": "Native escalation records + optional read-only support sync"
  },
  "survey": {
    "id": "survey",
    "name": "Microsoft Forms / approved customer survey tool",
    "url": "https://forms.office.com/",
    "use": "Send an approved survey, record who was invited, response timing and sample size, then summarize responses without overstating representativeness.",
    "access": "Tenant/policy approval required. Alternative: consented interview or approved Google Forms. Do not publish identifiable feedback without permission.",
    "returns": "Survey version, invitation/response period, sample size, metric definition and permitted aggregate export.",
    "mode": "External launch + aggregate import; permissions-aware distribution later"
  },
  "csm": {
    "id": "csm",
    "name": "Gainsight / existing customer-success platform",
    "url": "https://www.gainsight.com/",
    "use": "Review account scorecards, customer goals, interactions and success-plan tasks; reconcile subjective sentiment with observed usage/value.",
    "access": "Licensed company tenant required. Fallback: CRM account record and a spreadsheet health scorecard.",
    "returns": "Account ID, health dimensions, underlying evidence, action plan and review date.",
    "mode": "Native health workspace + optional tenant connector"
  }
};
