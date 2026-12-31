window.WORKFLOW = {
  "number": 6,
  "slug": "06-contact-discovery-human-flow",
  "title": "Contact Discovery",
  "goal": "Humans figure out exactly which people inside the target company to talk to - the decision-makers and influencers - and get verified, compliant ways to reach them.",
  "sourceFile": "06-contact-discovery-human-flow.md",
  "source": "# Contact Discovery - The Human Working Model\n\n> **Stage 6 of the Complete Customer Lifecycle**\n> **What it achieves:** Humans figure out **exactly which people inside the target company to talk to** - the decision-makers and influencers - and get verified, compliant ways to reach them.\n\nDescribed so each human role can later become an independent agent.\n\n---\n\n## 1. The humans involved (roles)\n\n| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Sales/account owner** | Owns the account | Decides who the right people are |\n| **SDR / researcher** | The finder | Locates individuals and their contact details |\n| **Ops/compliance** | The gatekeeper | Verifies data and checks it's legal to contact |\n| **Reviewer** | The checker | Confirms the targets are right and reachable |\n\n---\n\n## 2. Trigger & inputs\n\n**What starts the work:** a qualified opportunity + buying context from Opportunity Assessment (Stage 5).\n\n**What humans gather first:**\n- The company and the opportunity (what problem we're bringing).\n- Which roles likely care (e.g., \"Head of Ops owns this; CFO signs the cheque\").\n- A mental model of the buying committee (who decides, who uses, who blocks, who champions).\n- Any do-not-contact rules and compliance constraints.\n\n---\n\n## 3. The human workflow, step by step\n\n### Step 1 - Define who we need (Account owner)\n- Lists the target roles and the committee functions: economic buyer, technical evaluator, end user, likely champion, possible blocker.\n- **Judgment call:** given this specific deal, whose buy-in actually matters.\n- **Produces:** a target profile. **Hands to:** the researcher.\n\n### Step 2 - Find the people (SDR / researcher)\n- Searches LinkedIn, the company's team/about pages, news mentions, org-chart tools, conference speaker lists.\n- Writes down names, titles, and where each was found.\n- **Judgment call:** which titles actually map to the roles we need (titles vary wildly between companies).\n- **Produces:** a list of candidate people. **Hands to:** cleanup.\n\n### Step 3 - Dedupe & attach to the account (Researcher/Ops)\n- Merges duplicate profiles; makes sure each person is tied to the right company.\n- **Produces:** a clean people list. **Hands to:** verification.\n\n### Step 4 - Get & verify contact details (Ops)\n- Finds reachable channels: work email, LinkedIn, phone. Verifies emails are valid/deliverable.\n- Applies compliance: are we allowed to contact this person this way (GDPR/consent)? Honor suppression lists.\n- **Judgment call:** is this channel legitimate and compliant to use?\n- **Produces:** verified, compliant contacts. **Hands to:** committee mapping.\n\n### Step 5 - Map the committee & prioritize (Account owner)\n- Places each person in the buying committee; rates them on role relevance, decision authority, reachability, champion potential, and data confidence.\n- Picks the primary entry point (often a champion, sometimes top-down).\n- **Judgment call:** best way in - who to approach first and how.\n- **Produces:** a stakeholder map. **Hands to:** the reviewer.\n\n### Step 6 - Check the targets (Reviewer)\n- Verifies the people still work there, the roles fit, and contacting them is clean: \"This person left; this title isn't really the buyer; do we have consent here?\"\n- Sends bad ones for re-check.\n- **Produces:** a verified stakeholder map. **Hands to:** the account owner.\n\n### Step 7 - Approve & package (Account owner)\n- Confirms the primary + secondary targets and the entry strategy.\n- Packages for the next stage (Customer Outreach).\n- **Produces:** the stakeholder map for Stage 7.\n\n---\n\n## 4. Handoffs (who passes what to whom)\n\n```\nAccount owner --(target profile)--> Researcher --(candidate people)-->\nResearcher/Ops --(clean people list)--> Ops --(verified compliant contacts)-->\nAccount owner --(stakeholder map)--> Reviewer --(verified map)-->\nAccount owner --(approved targets + entry strategy)--> STAGE 7\n```\n\n- **Into this stage:** opportunity + buying context (from Opportunity Assessment).\n- **Out of this stage:** a verified, compliant, prioritized buying committee + entry point, delivered to **Customer Outreach**.\n\n---\n\n## 5. The judgment calls (the hard-to-automate core)\n\n1. **Whose buy-in actually matters** for this deal.\n2. **Mapping messy real titles** to committee roles.\n3. **Is this channel legitimate and compliant** to use.\n4. **Best way in** (top-down vs. champion-led vs. multi-thread).\n5. **Is this person still current** and in the right role.\n6. **Primary vs. secondary** target sequencing.\n\n---\n\n## 6. Tools humans use & artifacts they produce\n\n| Tools | Artifacts produced |\n|-------|--------------------|\n| CRM, opportunity brief | Target profile |\n| LinkedIn, team pages, org-chart tools | Candidate people list |\n| CRM dedupe | Clean people list |\n| Email verification, consent/suppression lists | Verified compliant contacts |\n| Stakeholder-map template | Stakeholder map |\n| Review | Approved targets + entry strategy |\n\n---\n\n## 7. How humans catch mistakes (quality checks / failure modes)\n\n- **\"Still there?\" check** - people change jobs; stale contacts waste outreach.\n- **Compliance gate** - contacting without a legal basis is a real risk.\n- **Role-fit check** - a flashy title may not be the actual buyer.\n- **Common failure modes:** single-threading one contact, wrong-buyer targeting, unverified emails, ignoring consent rules.\n\n---\n\n## 8. Agent-conversion map\n\n| Human activity | Could become agent |\n|----------------|--------------------|\n| Defining the profile | Intake agent |\n| Finding people | Sourcing agents |\n| Dedupe & attach | Identity-resolution agent |\n| Verify + compliance | Verification agents |\n| Committee mapping & scoring | Scoring agent |\n| Checking targets | Critic agent |\n| Approving | Reporting agent + human/compliance approval |\n\n> The SDR routine \"define roles -> find people -> verify -> map committee\" becomes a sourcing-and-verification agent pipeline with a hard compliance gate.\n\n",
  "steps": [
    {
      "number": 1,
      "title": "Define who we need",
      "owner": "Account owner",
      "output": "a target profile",
      "activities": [
        "Lists the target roles and the committee functions: economic buyer, technical evaluator, end user, likely champion, possible blocker.",
        "Judgment call: given this specific deal, whose buy-in actually matters."
      ],
      "sourceLine": 35,
      "editor": {
        "kind": "canvas",
        "title": "Buying committee role map",
        "instructions": "Map the economic buyer, champion and technical evaluator; label whose approval influences whom.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Buying committee profile",
      "fields": [
        {
          "label": "Deal-specific influence model",
          "example": "Finance owns the pain; CFO funds; IT assesses integration.",
          "type": "textarea",
          "options": [],
          "help": "How the people involved can approve, champion, evaluate or block this particular deal. Do not assume job title alone determines influence."
        },
        {
          "label": "Do-not-contact constraints",
          "example": "Honor suppression lists and obtain appropriate review before real contact.",
          "type": "textarea",
          "options": [],
          "help": "Rules and suppression conditions that prohibit contacting a person or using a channel. Record them before any outreach planning."
        }
      ],
      "columns": [
        "Committee role",
        "Likely title",
        "Reason needed"
      ],
      "examples": [
        [
          "Economic buyer",
          "CFO",
          "Budget"
        ],
        [
          "Champion",
          "Head of Finance",
          "Process owner"
        ],
        [
          "Technical evaluator",
          "IT lead",
          "Security and integration"
        ]
      ],
      "action": "Publish target profiles",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The buying function being sought or assigned, such as economic buyer, champion, evaluator or blocker. It may differ from the person's job title.",
        "The person's job title or the title expected to hold a needed responsibility. Verify role fit instead of assuming title proves authority.",
        "Why this stakeholder's participation or approval is necessary for this particular deal."
      ],
      "outputHelp": "The output from “Define who we need”, prepared by Account owner. It captures a target profile. Map the economic buyer, champion and technical evaluator; label whose approval influences whom. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Buying committee role map. Each record captures Committee role, Likely title, Reason needed. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S06-P01",
        "actions": [
          "Open the approved opportunity and identify who owns the workflow, who funds change, who evaluates technology and who may block adoption.",
          "Draw committee roles before naming people; distinguish decision authority from everyday use and enthusiasm.",
          "Write likely titles and responsibilities for each function, including regional or business-unit scope.",
          "List required buying coverage and permitted contact channels, then give the researcher a role-based target profile."
        ],
        "completion": "The required functions follow from this deal, not a generic list of executives. Budget authority remains unknown until supported.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 5,
            "step": 7,
            "title": "the opportunity brief for Stage 6",
            "fields": [
              "Pursuit rationale",
              "Buying context",
              "Entry strategy"
            ],
            "columns": [
              "Opportunity",
              "Target role",
              "Why they care"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          }
        ],
        "supplies": "Current professional identity sources; jurisdiction/channel contact policy; permission evidence and a current suppression list.",
        "tools": [
          "crm",
          "docs",
          "draw"
        ],
        "future": "Add role profiles separate from people and explicit influence relationships, with opportunity/account scope."
      },
      "input": "What starts the work: a qualified opportunity + buying context from Opportunity Assessment (Stage 5).\n\nWhat humans gather first:\n- The company and the opportunity (what problem we're bringing).\n- Which roles likely care (e.g., \"Head of Ops owns this; CFO signs the cheque\").\n- A mental model of the buying committee (who decides, who uses, who blocks, who champions).\n- Any do-not-contact rules and compliance constraints."
    },
    {
      "number": 2,
      "title": "Find the people",
      "owner": "SDR / researcher",
      "output": "a list of candidate people",
      "activities": [
        "Searches LinkedIn, the company's team/about pages, news mentions, org-chart tools, conference speaker lists.",
        "Writes down names, titles, and where each was found.",
        "Judgment call: which titles actually map to the roles we need (titles vary wildly between companies)."
      ],
      "sourceLine": 40,
      "editor": {
        "kind": "evidence",
        "title": "People sourcing directory",
        "instructions": "Create person cards with title, account, source and likely buying role.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "People sourcing board",
      "fields": [
        {
          "label": "Title mapping rationale",
          "example": "Confirm responsibilities rather than relying on senior titles.",
          "type": "textarea",
          "options": [],
          "help": "Why a real job title is believed to match a buying-committee role. Base the mapping on responsibilities rather than seniority alone."
        }
      ],
      "columns": [
        "Name",
        "Title",
        "Company",
        "Source",
        "Likely role"
      ],
      "examples": [
        [
          "Morgan Vale",
          "Head of Finance",
          "Northstar Freight",
          "Fictional team page",
          "Champion"
        ],
        [
          "Riley Chen",
          "CFO",
          "Northstar Freight",
          "Fictional team page",
          "Economic buyer"
        ]
      ],
      "action": "Capture candidate people",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The individual involved in this record. Attach them to the correct account and avoid treating a fictional demo identity as a verified person.",
        "The person's job title or the title expected to hold a needed responsibility. Verify role fit instead of assuming title proves authority.",
        "The account this record belongs to. A canonical company is the agreed identity retained after resolving duplicates.",
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified.",
        "The buying function being sought or assigned, such as economic buyer, champion, evaluator or blocker. It may differ from the person's job title."
      ],
      "outputHelp": "The output from “Find the people”, prepared by SDR / researcher. It captures a list of candidate people. Create person cards with title, account, source and likely buying role. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in People sourcing directory. Each record captures Name, Title, Company, Source, Likely role. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S06-P02",
        "actions": [
          "Search the company name plus role/title synonyms on LinkedIn and the company leadership/team pages.",
          "Inspect current role dates, account affiliation and job responsibilities; use conference speakers or public news only as supplementary evidence.",
          "Record name, title, public professional URL, source date and the committee function the role might fulfill.",
          "Mark uncertain employment or title fit for checking; do not enrich with sensitive personal details or bypass profile restrictions."
        ],
        "completion": "Each candidate has a traceable professional source and correct company context. Title alone is not evidence of buying authority.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 5,
            "step": 7,
            "title": "the opportunity brief for Stage 6",
            "fields": [
              "Pursuit rationale",
              "Buying context",
              "Entry strategy"
            ],
            "columns": [
              "Opportunity",
              "Target role",
              "Why they care"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 6,
            "step": 1,
            "title": "a target profile",
            "fields": [
              "Deal-specific influence model",
              "Do-not-contact constraints"
            ],
            "columns": [
              "Committee role",
              "Likely title",
              "Reason needed"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Current professional identity sources; jurisdiction/channel contact policy; permission evidence and a current suppression list.",
        "tools": [
          "linkedin",
          "website",
          "search",
          "directory",
          "sheets"
        ],
        "future": "Add person-source records, employment periods, candidate committee roles and source-specific manual launch links."
      },
      "input": "a target profile"
    },
    {
      "number": 3,
      "title": "Dedupe & attach to the account",
      "owner": "Researcher/Ops",
      "output": "a clean people list",
      "activities": [
        "Merges duplicate profiles; makes sure each person is tied to the right company."
      ],
      "sourceLine": 46,
      "editor": {
        "kind": "compare",
        "title": "Contact identity merge desk",
        "instructions": "Compare candidate identities and retain aliases when merging into a canonical account contact.",
        "groupColumn": 0,
        "lanes": [],
        "merge": true
      },
      "workspace": "Contact identity resolution",
      "fields": [
        {
          "label": "Identity matching rules",
          "example": "Match company, role and source before merging profiles.",
          "type": "textarea",
          "options": [],
          "help": "Evidence needed to decide that two profiles refer to the same person at the same account. Preserve ambiguity where identity is uncertain."
        }
      ],
      "columns": [
        "Canonical person",
        "Account",
        "Aliases",
        "Identity confidence"
      ],
      "examples": [
        [
          "Morgan Vale",
          "Northstar Freight",
          "M. Vale",
          "Fictional identity only"
        ]
      ],
      "action": "Publish clean people list",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The individual involved in this record. Attach them to the correct account and avoid treating a fictional demo identity as a verified person.",
        "The account this record belongs to. A canonical company is the agreed identity retained after resolving duplicates.",
        "Alternate names or profiles combined into a canonical identity. Preserve them so the merge can be reviewed later.",
        "How certain the team is about this claim, estimate or identity match and the basis for that confidence."
      ],
      "outputHelp": "The output from “Dedupe & attach to the account”, prepared by Researcher/Ops. It captures a clean people list. Compare candidate identities and retain aliases when merging into a canonical account contact. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Contact identity merge desk. Each record captures Canonical person, Account, Aliases, Identity confidence. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S06-P03",
        "actions": [
          "Compare candidate profiles by name, company, role history and URL; beware of namesakes and old employment records.",
          "Merge only when the identity evidence supports one person, recording aliases and all contributing sources.",
          "Attach the canonical person to the correct account and employment relationship, not just a company name string.",
          "Retain uncertain matches separately and export a clean list plus merge log for verification."
        ],
        "completion": "No merge is based solely on similar spelling. A person can have multiple historical affiliations without being duplicated incorrectly.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 5,
            "step": 7,
            "title": "the opportunity brief for Stage 6",
            "fields": [
              "Pursuit rationale",
              "Buying context",
              "Entry strategy"
            ],
            "columns": [
              "Opportunity",
              "Target role",
              "Why they care"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 6,
            "step": 1,
            "title": "a target profile",
            "fields": [
              "Deal-specific influence model",
              "Do-not-contact constraints"
            ],
            "columns": [
              "Committee role",
              "Likely title",
              "Reason needed"
            ],
            "purpose": "Reference the original Buying committee role map so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 6,
            "step": 2,
            "title": "a list of candidate people",
            "fields": [
              "Title mapping rationale"
            ],
            "columns": [
              "Name",
              "Title",
              "Company",
              "Source",
              "Likely role"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Current professional identity sources; jurisdiction/channel contact policy; permission evidence and a current suppression list.",
        "tools": [
          "crm",
          "sheets",
          "linkedin",
          "website"
        ],
        "future": "Add person IDs, dated account affiliations, duplicate-review queues and reversible source-preserving merges."
      },
      "input": "a list of candidate people"
    },
    {
      "number": 4,
      "title": "Get & verify contact details",
      "owner": "Ops",
      "output": "verified, compliant contacts",
      "activities": [
        "Finds reachable channels: work email, LinkedIn, phone. Verifies emails are valid/deliverable.",
        "Applies compliance: are we allowed to contact this person this way (GDPR/consent)? Honor suppression lists.",
        "Judgment call: is this channel legitimate and compliant to use?"
      ],
      "sourceLine": 50,
      "editor": {
        "kind": "review",
        "title": "Contact permission review",
        "instructions": "Review channel verification, permission and suppression. A checked item is only a local review, not legal consent.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Channel & compliance gate",
      "fields": [
        {
          "label": "Compliance review",
          "example": "Approved for simulation",
          "type": "select",
          "options": [
            "Pending",
            "Approved for simulation",
            "Blocked"
          ],
          "help": "The status of the local simulated permission review. Pending or blocked is not approval; this prototype cannot establish a real legal basis for contact."
        },
        {
          "label": "Legal basis / permission notes",
          "example": "Simulation only; no actual consent or legal determination.",
          "type": "textarea",
          "options": [],
          "help": "The permission rationale, restrictions and evidence a reviewer would need before real contact. A demo entry is not legal advice or actual consent."
        },
        {
          "label": "Suppression check",
          "example": "Fictional contact is not in the demo suppression list.",
          "type": "textarea",
          "options": [],
          "help": "The result of checking do-not-contact and opt-out rules. Include the checked list or source and the outcome; unknown is not permission."
        }
      ],
      "columns": [
        "Person",
        "Channel",
        "Address",
        "Verification",
        "Permission",
        "Suppressed?"
      ],
      "examples": [
        [
          "Morgan Vale",
          "Work email",
          "morgan@northstar.example",
          "Demo only — not deliverable",
          "Simulation approved",
          "No"
        ]
      ],
      "action": "Record channel review",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The individual involved in this record. Attach them to the correct account and avoid treating a fictional demo identity as a verified person.",
        "The means of communication, such as work email, phone or a professional network, subject to verification and permission.",
        "The email address or other channel identifier used to reach this person. Recording it does not verify deliverability or permission.",
        "What has been checked about the contact details or record and the result. Demo data is not real verification.",
        "The recorded contact permission or legal-basis review for this channel. Do not infer permission from merely possessing an address.",
        "Whether this person must not be contacted because of an opt-out or another suppression rule. Unknown must not be treated as No."
      ],
      "outputHelp": "The output from “Get & verify contact details”, prepared by Ops. It captures verified, compliant contacts. Review channel verification, permission and suppression. A checked item is only a local review, not legal consent. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Contact permission review. Each record captures Person, Channel, Address, Verification, Permission, Suppressed?. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S06-P04",
        "actions": [
          "Identify an appropriately sourced work channel and record where it came from. Do not guess a private address or assume public listing permits marketing.",
          "For a business email, run a verification check and retain provider result/time. Treat accept-all or unknown as uncertain, not confirmed deliverability.",
          "Have the authorized reviewer assess jurisdiction, purpose, channel, legal basis/permission, notice and the current suppression list.",
          "Record separate outcomes for identity, deliverability and permission; block suppressed or unsupported channels regardless of other checks.",
          "Publish only allowed contacts with restrictions and review date; retain blocked candidates so they are not accidentally reintroduced."
        ],
        "completion": "Permission is a human compliance decision and cannot be inferred from Hunter, LinkedIn or a valid-looking email. No real contacting from a demo approval.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 5,
            "step": 7,
            "title": "the opportunity brief for Stage 6",
            "fields": [
              "Pursuit rationale",
              "Buying context",
              "Entry strategy"
            ],
            "columns": [
              "Opportunity",
              "Target role",
              "Why they care"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 6,
            "step": 1,
            "title": "a target profile",
            "fields": [
              "Deal-specific influence model",
              "Do-not-contact constraints"
            ],
            "columns": [
              "Committee role",
              "Likely title",
              "Reason needed"
            ],
            "purpose": "Reference the original Buying committee role map so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 6,
            "step": 3,
            "title": "a clean people list",
            "fields": [
              "Identity matching rules"
            ],
            "columns": [
              "Canonical person",
              "Account",
              "Aliases",
              "Identity confidence"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Current professional identity sources; jurisdiction/channel contact policy; permission evidence and a current suppression list.",
        "tools": [
          "verify",
          "privacy",
          "crm",
          "website"
        ],
        "future": "Add permission/suppression as separate records with reviewer/evidence/expiry; secure personal-data storage and deletion controls must precede contact integrations."
      },
      "input": "a clean people list"
    },
    {
      "number": 5,
      "title": "Map the committee & prioritize",
      "owner": "Account owner",
      "output": "a stakeholder map",
      "activities": [
        "Places each person in the buying committee; rates them on role relevance, decision authority, reachability, champion potential, and data confidence.",
        "Picks the primary entry point (often a champion, sometimes top-down).",
        "Judgment call: best way in - who to approach first and how."
      ],
      "sourceLine": 56,
      "editor": {
        "kind": "canvas",
        "title": "Stakeholder influence canvas",
        "instructions": "Position stakeholders and draw labeled influence relationships. Record authority, champion strength and sequencing below.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Stakeholder influence map",
      "fields": [
        {
          "label": "Primary entry strategy",
          "example": "Champion-led conversation with finance owner.",
          "type": "textarea",
          "options": [],
          "help": "The first person and approach chosen to enter the account, with the reason they are a relevant starting point."
        },
        {
          "label": "Coverage gaps",
          "example": "IT evaluator still to be confirmed.",
          "type": "textarea",
          "options": [],
          "help": "Buying roles, contacts or sources still missing from the stakeholder picture. Highlight gaps that could prevent a complete buying conversation."
        }
      ],
      "columns": [
        "Person",
        "Committee role",
        "Authority / 5",
        "Champion / 5",
        "Reachability / 5",
        "Sequence"
      ],
      "examples": [
        [
          "Morgan Vale",
          "Champion",
          "3",
          "4",
          "3",
          "Primary"
        ],
        [
          "Riley Chen",
          "Economic buyer",
          "5",
          "2",
          "2",
          "Secondary"
        ]
      ],
      "action": "Publish stakeholder map",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The individual involved in this record. Attach them to the correct account and avoid treating a fictional demo identity as a verified person.",
        "The buying function being sought or assigned, such as economic buyer, champion, evaluator or blocker. It may differ from the person's job title.",
        "A 1–5 assessment of this person's decision-making power for the deal. Higher means greater authority, not simply a more impressive title.",
        "A 1–5 assessment of willingness and ability to advocate internally. A friendly user is not necessarily an influential champion.",
        "A 1–5 assessment of whether the target can realistically be reached through appropriate, permitted channels.",
        "The contact's position in the entry strategy, such as primary or secondary. Explain who should be approached first."
      ],
      "outputHelp": "The output from “Map the committee & prioritize”, prepared by Account owner. It captures a stakeholder map. Position stakeholders and draw labeled influence relationships. Record authority, champion strength and sequencing below. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Stakeholder influence canvas. Each record captures Person, Committee role, Authority / 5, Champion / 5, Reachability / 5, Sequence. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S06-P05",
        "actions": [
          "Place verified people into the committee map using their actual responsibilities and account scope.",
          "Add labeled influence/approval relationships only where supported; unknown relationships remain questions.",
          "Rate role relevance, authority, reachability, champion potential and confidence independently.",
          "Choose a primary entry and backup contacts; explain champion-led versus top-down sequencing and preserve the evidence for that judgment."
        ],
        "completion": "The map covers key roles without treating one friendly contact as the whole committee. Uncertain authority is called out.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 5,
            "step": 7,
            "title": "the opportunity brief for Stage 6",
            "fields": [
              "Pursuit rationale",
              "Buying context",
              "Entry strategy"
            ],
            "columns": [
              "Opportunity",
              "Target role",
              "Why they care"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 6,
            "step": 1,
            "title": "a target profile",
            "fields": [
              "Deal-specific influence model",
              "Do-not-contact constraints"
            ],
            "columns": [
              "Committee role",
              "Likely title",
              "Reason needed"
            ],
            "purpose": "Reference the original Buying committee role map so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 6,
            "step": 3,
            "title": "a clean people list",
            "fields": [
              "Identity matching rules"
            ],
            "columns": [
              "Canonical person",
              "Account",
              "Aliases",
              "Identity confidence"
            ],
            "purpose": "Reference the original Contact identity merge desk so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 6,
            "step": 4,
            "title": "verified, compliant contacts",
            "fields": [
              "Compliance review",
              "Legal basis / permission notes",
              "Suppression check"
            ],
            "columns": [
              "Person",
              "Channel",
              "Address",
              "Verification",
              "Permission",
              "Suppressed?"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Current professional identity sources; jurisdiction/channel contact policy; permission evidence and a current suppression list.",
        "tools": [
          "draw",
          "crm",
          "sheets"
        ],
        "future": "Add relationship evidence, role coverage indicators and multi-threaded contact sequencing to the visual map."
      },
      "input": "verified, compliant contacts"
    },
    {
      "number": 6,
      "title": "Check the targets",
      "owner": "Reviewer",
      "output": "a verified stakeholder map",
      "activities": [
        "Verifies the people still work there, the roles fit, and contacting them is clean: \"This person left; this title isn't really the buyer; do we have consent here?\"",
        "Sends bad ones for re-check."
      ],
      "sourceLine": 62,
      "editor": {
        "kind": "review",
        "title": "Stakeholder freshness review",
        "instructions": "Check current employment, role fit and allowed channels; assign any necessary follow-up.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Contact freshness review",
      "fields": [
        {
          "label": "Reviewer conclusion",
          "example": "Demo personas only; verify current employment and permission before real use.",
          "type": "textarea",
          "options": [],
          "help": "The reviewer's summary of what was checked, which issues remain and whether the current records can be used for the next activity."
        }
      ],
      "columns": [
        "Person",
        "Current employer checked",
        "Role fit",
        "Channel review",
        "Follow-up"
      ],
      "examples": [
        [
          "Morgan Vale",
          "Fictional sample",
          "Finance owner",
          "Simulation only",
          "Real verification required"
        ]
      ],
      "action": "Review stakeholder map",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The individual involved in this record. Attach them to the correct account and avoid treating a fictional demo identity as a verified person.",
        "The evidence or outcome of checking that the person still works at this account.",
        "Whether the company or person actually matches the required segment or responsibility, based on evidence rather than a name or title alone.",
        "The result of checking whether the proposed communication channel is current, appropriate and permitted.",
        "The additional action or answer owed after this interaction or review, with an owner and due date where possible."
      ],
      "outputHelp": "The output from “Check the targets”, prepared by Reviewer. It captures a verified stakeholder map. Check current employment, role fit and allowed channels; assign any necessary follow-up. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Stakeholder freshness review. Each record captures Person, Current employer checked, Role fit, Channel review, Follow-up. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S06-P06",
        "actions": [
          "Recheck current employment and role on professional and company sources before approving contact.",
          "Inspect channel permission and suppression evidence, dates and restrictions alongside identity verification.",
          "Challenge incorrect buyer mappings and stale profiles; route those people back to sourcing or verification.",
          "Record a reviewer decision per person and whether the committee still has uncovered functions."
        ],
        "completion": "All chosen targets are current enough, role-relevant and allowed for the intended channel; failed checks block those targets.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 5,
            "step": 7,
            "title": "the opportunity brief for Stage 6",
            "fields": [
              "Pursuit rationale",
              "Buying context",
              "Entry strategy"
            ],
            "columns": [
              "Opportunity",
              "Target role",
              "Why they care"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 6,
            "step": 1,
            "title": "a target profile",
            "fields": [
              "Deal-specific influence model",
              "Do-not-contact constraints"
            ],
            "columns": [
              "Committee role",
              "Likely title",
              "Reason needed"
            ],
            "purpose": "Reference the original Buying committee role map so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 6,
            "step": 2,
            "title": "a list of candidate people",
            "fields": [
              "Title mapping rationale"
            ],
            "columns": [
              "Name",
              "Title",
              "Company",
              "Source",
              "Likely role"
            ],
            "purpose": "Reference the original People sourcing directory so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 6,
            "step": 4,
            "title": "verified, compliant contacts",
            "fields": [
              "Compliance review",
              "Legal basis / permission notes",
              "Suppression check"
            ],
            "columns": [
              "Person",
              "Channel",
              "Address",
              "Verification",
              "Permission",
              "Suppressed?"
            ],
            "purpose": "Reference the original Contact permission review so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 6,
            "step": 5,
            "title": "a stakeholder map",
            "fields": [
              "Primary entry strategy",
              "Coverage gaps"
            ],
            "columns": [
              "Person",
              "Committee role",
              "Authority / 5",
              "Champion / 5",
              "Reachability / 5",
              "Sequence"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Current professional identity sources; jurisdiction/channel contact policy; permission evidence and a current suppression list.",
        "tools": [
          "linkedin",
          "website",
          "crm",
          "privacy"
        ],
        "future": "Add per-person freshness/permission review, recheck dates, blocking findings and coverage gaps."
      },
      "input": "a stakeholder map"
    },
    {
      "number": 7,
      "title": "Approve & package",
      "owner": "Account owner",
      "output": "the stakeholder map for Stage 7",
      "activities": [
        "Confirms the primary + secondary targets and the entry strategy.",
        "Packages for the next stage (Customer Outreach)."
      ],
      "sourceLine": 67,
      "editor": {
        "kind": "document",
        "title": "Contact entry strategy pack",
        "instructions": "Write the primary and secondary entry strategy and retain person-specific value angles.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Outreach entry-point handoff",
      "fields": [
        {
          "label": "Approved entry strategy",
          "example": "Start with finance owner, with a concise workflow question.",
          "type": "textarea",
          "options": [],
          "help": "How to start a relevant, permission-aware conversation with the account. Identify the entry contact, value angle and order of approaches."
        },
        {
          "label": "Secondary coverage",
          "example": "Approach CFO only after relevance and contact rules are checked.",
          "type": "textarea",
          "options": [],
          "help": "Other stakeholders to involve after the first contact, including their roles and the conditions for approaching them."
        }
      ],
      "columns": [
        "Person",
        "Priority",
        "Value angle",
        "Allowed demo channel"
      ],
      "examples": [
        [
          "Morgan Vale",
          "Primary",
          "Recover finance capacity",
          "Simulated email"
        ]
      ],
      "action": "Approve contact handoff",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The individual involved in this record. Attach them to the correct account and avoid treating a fictional demo identity as a verified person.",
        "The relative order of attention for this target or action, based on relevance and urgency rather than row order alone.",
        "The benefit most relevant to this person's responsibilities and the problem under discussion.",
        "The channel permitted for the local outreach simulation. It does not authorize or perform real contact."
      ],
      "outputHelp": "The output from “Approve & package”, prepared by Account owner. It captures the stakeholder map for Stage 7. Write the primary and secondary entry strategy and retain person-specific value angles. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Contact entry strategy pack. Each record captures Person, Priority, Value angle, Allowed demo channel. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S06-P07",
        "actions": [
          "Choose primary and secondary verified targets, with the appropriate channel and opportunity-specific value angle.",
          "Attach the committee map and permission references; include any limits on timing, geography or use of the channel.",
          "State the sequence stop conditions and open questions to be handled before real outreach.",
          "Give Stage 7 an approved target/version bundle and require acceptance of the suppression constraints."
        ],
        "completion": "The outreach owner receives both contact context and restrictions, not an unrestricted list of email addresses.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 5,
            "step": 7,
            "title": "the opportunity brief for Stage 6",
            "fields": [
              "Pursuit rationale",
              "Buying context",
              "Entry strategy"
            ],
            "columns": [
              "Opportunity",
              "Target role",
              "Why they care"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 6,
            "step": 1,
            "title": "a target profile",
            "fields": [
              "Deal-specific influence model",
              "Do-not-contact constraints"
            ],
            "columns": [
              "Committee role",
              "Likely title",
              "Reason needed"
            ],
            "purpose": "Reference the original Buying committee role map so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 6,
            "step": 4,
            "title": "verified, compliant contacts",
            "fields": [
              "Compliance review",
              "Legal basis / permission notes",
              "Suppression check"
            ],
            "columns": [
              "Person",
              "Channel",
              "Address",
              "Verification",
              "Permission",
              "Suppressed?"
            ],
            "purpose": "Reference the original Contact permission review so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 6,
            "step": 5,
            "title": "a stakeholder map",
            "fields": [
              "Primary entry strategy",
              "Coverage gaps"
            ],
            "columns": [
              "Person",
              "Committee role",
              "Authority / 5",
              "Champion / 5",
              "Reachability / 5",
              "Sequence"
            ],
            "purpose": "Reference the original Stakeholder influence canvas so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-6",
            "kind": "local",
            "stage": 6,
            "step": 6,
            "title": "a verified stakeholder map",
            "fields": [
              "Reviewer conclusion"
            ],
            "columns": [
              "Person",
              "Current employer checked",
              "Role fit",
              "Channel review",
              "Follow-up"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Current professional identity sources; jurisdiction/channel contact policy; permission evidence and a current suppression list.",
        "tools": [
          "docs",
          "crm"
        ],
        "future": "Add target-bundle versioning with channel-level authorization and a shared suppression reference that cannot be lost during export/import."
      },
      "input": "a verified stakeholder map"
    }
  ],
  "sections": {
    "1": "| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Sales/account owner** | Owns the account | Decides who the right people are |\n| **SDR / researcher** | The finder | Locates individuals and their contact details |\n| **Ops/compliance** | The gatekeeper | Verifies data and checks it's legal to contact |\n| **Reviewer** | The checker | Confirms the targets are right and reachable |",
    "2": "**What starts the work:** a qualified opportunity + buying context from Opportunity Assessment (Stage 5).\n\n**What humans gather first:**\n- The company and the opportunity (what problem we're bringing).\n- Which roles likely care (e.g., \"Head of Ops owns this; CFO signs the cheque\").\n- A mental model of the buying committee (who decides, who uses, who blocks, who champions).\n- Any do-not-contact rules and compliance constraints.",
    "4": "```\nAccount owner --(target profile)--> Researcher --(candidate people)-->\nResearcher/Ops --(clean people list)--> Ops --(verified compliant contacts)-->\nAccount owner --(stakeholder map)--> Reviewer --(verified map)-->\nAccount owner --(approved targets + entry strategy)--> STAGE 7\n```\n\n- **Into this stage:** opportunity + buying context (from Opportunity Assessment).\n- **Out of this stage:** a verified, compliant, prioritized buying committee + entry point, delivered to **Customer Outreach**.",
    "5": "1. **Whose buy-in actually matters** for this deal.\n2. **Mapping messy real titles** to committee roles.\n3. **Is this channel legitimate and compliant** to use.\n4. **Best way in** (top-down vs. champion-led vs. multi-thread).\n5. **Is this person still current** and in the right role.\n6. **Primary vs. secondary** target sequencing.",
    "6": "| Tools | Artifacts produced |\n|-------|--------------------|\n| CRM, opportunity brief | Target profile |\n| LinkedIn, team pages, org-chart tools | Candidate people list |\n| CRM dedupe | Clean people list |\n| Email verification, consent/suppression lists | Verified compliant contacts |\n| Stakeholder-map template | Stakeholder map |\n| Review | Approved targets + entry strategy |",
    "7": "**\"Still there?\" check** - people change jobs; stale contacts waste outreach.\n- **Compliance gate** - contacting without a legal basis is a real risk.\n- **Role-fit check** - a flashy title may not be the actual buyer.\n- **Common failure modes:** single-threading one contact, wrong-buyer targeting, unverified emails, ignoring consent rules.",
    "8": "| Human activity | Could become agent |\n|----------------|--------------------|\n| Defining the profile | Intake agent |\n| Finding people | Sourcing agents |\n| Dedupe & attach | Identity-resolution agent |\n| Verify + compliance | Verification agents |\n| Committee mapping & scoring | Scoring agent |\n| Checking targets | Critic agent |\n| Approving | Reporting agent + human/compliance approval |\n\n> The SDR routine \"define roles -> find people -> verify -> map committee\" becomes a sourcing-and-verification agent pipeline with a hard compliance gate."
  },
  "branches": [
    {
      "fromStep": 4,
      "to": "STOP",
      "condition": "Suppressed / no legal basis: do not contact"
    },
    {
      "fromStep": 6,
      "to": "S2",
      "condition": "Wrong or stale identity: source again"
    }
  ]
};
