window.WORKFLOW = {
  "number": 8,
  "slug": "08-customer-engagement-human-flow",
  "title": "Customer Engagement",
  "goal": "Humans turn a positive reply into a real meeting, prepare for it, run it, and capture what happened - building the relationship and starting a genuine conversation.",
  "sourceFile": "08-customer-engagement-human-flow.md",
  "source": "# Customer Engagement - The Human Working Model\n\n> **Stage 8 of the Complete Customer Lifecycle**\n> **What it achieves:** Humans **turn a positive reply into a real meeting**, prepare for it, run it, and capture what happened - building the relationship and starting a genuine conversation.\n\nDescribed so each human role can later become an independent agent.\n\n---\n\n## 1. The humans involved (roles)\n\n| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Account exec (AE)** | The relationship | Books, runs the meeting, owns next steps |\n| **SDR** | The scheduler | Coordinates times, sends invites |\n| **Solutions engineer (SE)** (optional) | Technical support | Joins for technical conversations |\n| **Sales manager** | The coach | Reviews prep and outcomes |\n\n---\n\n## 2. Trigger & inputs\n\n**What starts the work:** a positive responder + the message thread from Customer Outreach (Stage 7).\n\n**What humans gather first:**\n- Who replied and what they said.\n- The meeting goal (intro, discovery, demo).\n- Availability/calendars, an agenda, any materials to send ahead.\n- Who should attend from our side.\n\n---\n\n## 3. The human workflow, step by step\n\n### Step 1 - Decide the meeting goal (AE)\n- Sets what this meeting should achieve and the agenda; defines what \"success\" looks like.\n- **Judgment call:** how hard to push - trust-building first call vs. fast qualification.\n- **Produces:** an engagement plan. **Hands to:** the SDR.\n\n### Step 2 - Book the meeting (SDR)\n- Proposes times, negotiates over the thread, sends the invite + reminders, handles reschedules.\n- **Produces:** a confirmed meeting. **Hands to:** prep.\n\n### Step 3 - Build context & rapport angles (AE, with research)\n- Pulls the latest on the person/company; drafts rapport openers; anticipates their questions and likely objections.\n- **Judgment call:** what will resonate with this person.\n- **Produces:** a context pack. **Hands to:** meeting prep.\n\n### Step 4 - Prepare the briefing (AE / SE)\n- Writes talking points, discovery questions, and the agenda; sends a pre-read to the customer if useful.\n- **Produces:** a meeting brief. **Hands to:** the meeting itself.\n\n### Step 5 - Run the meeting (AE leads, SE assists)\n- Hosts the conversation: builds rapport, follows the agenda, asks discovery questions, listens, handles questions.\n- Someone takes notes and logs action items (often with consent to record).\n- **Judgment call:** reading the room, when to go deeper, when to pull back.\n- **Produces:** meeting notes. **Hands to:** outcome capture.\n\n### Step 6 - Capture the outcome (AE)\n- Classifies: advance / nurture / disqualify. Extracts the real pains and signals heard. Updates the CRM. Drafts a follow-up.\n- **Judgment call:** honest read of where the deal actually stands.\n- **Produces:** an engagement outcome. **Hands to:** review/follow-up.\n\n### Step 7 - Follow up & hand off (AE + Manager)\n- Manager sanity-checks the notes and next step. AE sends the follow-up and confirms the next action.\n- If advancing, routes to the next stage (Problem Discovery) with the relationship + what we learned.\n- **Produces:** the engagement record for Stage 9.\n\n---\n\n## 4. Handoffs (who passes what to whom)\n\n```\nAE --(engagement plan)--> SDR --(confirmed meeting)-->\nAE --(context pack)--> AE/SE --(meeting brief)-->\nAE+SE --(meeting notes)--> AE --(engagement outcome)-->\nAE+Manager --(follow-up + next step)--> STAGE 9\n```\n\n- **Into this stage:** positive responder + thread (from Customer Outreach).\n- **Out of this stage:** a booked/held meeting, captured outcome, and relationship context, delivered to **Problem Discovery** (if advancing).\n\n---\n\n## 5. The judgment calls (the hard-to-automate core)\n\n1. **How hard to push** on the first call.\n2. **What will resonate** with this specific person.\n3. **Reading the room** live and adapting.\n4. **Honest read** of whether the deal is advancing.\n5. **The right next step** to propose.\n\n---\n\n## 6. Tools humans use & artifacts they produce\n\n| Tools | Artifacts produced |\n|-------|--------------------|\n| CRM, calendar | Engagement plan |\n| Calendar, email, scheduler | Confirmed meeting |\n| LinkedIn, news, CRM | Context pack |\n| Doc/brief template | Meeting brief |\n| Video platform, note-taker/transcription | Meeting notes |\n| CRM | Engagement outcome + follow-up |\n\n---\n\n## 7. How humans catch mistakes (quality checks / failure modes)\n\n- **Manager review** - catches an over-optimistic read or a weak next step.\n- **Consent to record** - keeps note-taking legitimate.\n- **Clear next step** - \"no clear next action\" is the silent deal-killer humans watch for.\n- **Common failure modes:** no agenda, talking not listening, fuzzy next steps, over-reading politeness as buying intent.\n\n---\n\n## 8. Agent-conversion map\n\n| Human activity | Could become agent |\n|----------------|--------------------|\n| Setting the goal | Intake agent |\n| Booking | Scheduler agent |\n| Building context | Research agents |\n| Preparing the brief | Prep agent |\n| In-meeting support/notes | Assistant agent (human still leads) |\n| Capturing the outcome | Outcome agent |\n| Follow-up & routing | Critic/reporting agent |\n\n> Most of this stage is automatable *around* the meeting (schedule, prep, capture), but the meeting itself stays human-led - the agent assists, the human talks.\n\n",
  "steps": [
    {
      "number": 1,
      "title": "Decide the meeting goal",
      "owner": "AE",
      "output": "an engagement plan",
      "activities": [
        "Sets what this meeting should achieve and the agenda; defines what \"success\" looks like.",
        "Judgment call: how hard to push - trust-building first call vs. fast qualification."
      ],
      "sourceLine": 35,
      "editor": {
        "kind": "planner",
        "title": "Meeting agenda builder",
        "instructions": "Define the objective and participants. Build an ordered agenda around what the customer needs.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Meeting outcome planner",
      "fields": [
        {
          "label": "Meeting goal",
          "example": "Discovery",
          "type": "select",
          "options": [
            "Introduction",
            "Discovery",
            "Demo"
          ],
          "help": "The purpose of the meeting: introduction, discovery or demonstration. It guides the agenda and what a useful outcome looks like."
        },
        {
          "label": "Success definition",
          "example": "Understand current workflow and agree a useful next step.",
          "type": "textarea",
          "options": [],
          "help": "The observable result that would make this activity successful. Specify measurable or testable conditions rather than vague enthusiasm."
        },
        {
          "label": "Agenda",
          "example": "Introductions; current process; impact; next action.",
          "type": "textarea",
          "options": [],
          "help": "The planned topics and order of the conversation, aligned with the meeting goal and the customer's priorities."
        }
      ],
      "columns": [
        "Attendee",
        "Role",
        "Contribution"
      ],
      "examples": [
        [
          "Morgan Vale",
          "Customer finance owner",
          "Explain current process"
        ],
        [
          "Demo AE",
          "Account executive",
          "Listen and guide"
        ]
      ],
      "action": "Publish engagement plan",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A person participating in the meeting or demo, with their role and expected contribution.",
        "The person's responsibility in this meeting, process or engagement, not application access permissions.",
        "What this participant is expected to add to the session, such as process detail, technical input or decision authority."
      ],
      "outputHelp": "The output from “Decide the meeting goal”, prepared by AE. It captures an engagement plan. Define the objective and participants. Build an ordered agenda around what the customer needs. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Meeting agenda builder. Each record captures Attendee, Role, Contribution. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S08-P01",
        "actions": [
          "Read the positive reply and original value angle; determine whether the next call is introduction, discovery or demo.",
          "Write one meeting outcome and a short agenda with the customer’s concerns first.",
          "Choose internal attendees based on the technical/business questions, not availability alone.",
          "Define a reasonable next-step target without assuming the first meeting must secure budget or a deal."
        ],
        "completion": "The meeting has a purpose grounded in the reply and a proportionate level of qualification pressure.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 7,
            "step": 7,
            "title": "the list of warm responders for Stage 8",
            "fields": [
              "Handoff summary",
              "Optimization for non-responders"
            ],
            "columns": [
              "Responder",
              "Intent",
              "Conversation context",
              "Next owner"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          }
        ],
        "supplies": "Customer availability and actual reply thread; authorized calendar/meeting access; recording permission or a notes-only plan.",
        "tools": [
          "crm",
          "docs",
          "mail"
        ],
        "future": "Add meeting-plan records linked to the responder thread, participant roles and success criteria."
      },
      "input": "What starts the work: a positive responder + the message thread from Customer Outreach (Stage 7).\n\nWhat humans gather first:\n- Who replied and what they said.\n- The meeting goal (intro, discovery, demo).\n- Availability/calendars, an agenda, any materials to send ahead.\n- Who should attend from our side."
    },
    {
      "number": 2,
      "title": "Book the meeting",
      "owner": "SDR",
      "output": "a confirmed meeting",
      "activities": [
        "Proposes times, negotiates over the thread, sends the invite + reminders, handles reschedules."
      ],
      "sourceLine": 40,
      "editor": {
        "kind": "schedule",
        "title": "Meeting booking workspace",
        "instructions": "Choose a local meeting time, duration and timezone; track attendance and booking state.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Meeting scheduling desk",
      "fields": [
        {
          "label": "Meeting date & time",
          "example": "2027-01-07 10:00",
          "type": "text",
          "options": [],
          "help": "The agreed local date and clock time of the meeting. Interpret it using the separate timezone field; no invitation is sent automatically."
        },
        {
          "label": "Timezone",
          "example": "Europe/Amsterdam",
          "type": "text",
          "options": [],
          "help": "The timezone used to interpret the scheduled local date and time. Prefer a named region such as Europe/Amsterdam to avoid ambiguous offsets."
        },
        {
          "label": "Duration (minutes)",
          "example": 30,
          "type": "number",
          "options": [],
          "help": "The planned meeting length in minutes. Use it to keep the agenda realistic."
        },
        {
          "label": "Booking state",
          "example": "Confirmed",
          "type": "select",
          "options": [
            "Proposed",
            "Confirmed",
            "Reschedule requested"
          ],
          "help": "Whether the proposed meeting is unconfirmed, confirmed or requires rescheduling. Only a confirmed booking can advance as a completed booking."
        },
        {
          "label": "Invite / reminder notes",
          "example": "Simulated invitation; no calendar integration.",
          "type": "textarea",
          "options": [],
          "help": "Invitation details, reminders and rescheduling context. Entries are local notes, not real calendar actions."
        }
      ],
      "columns": [
        "Attendee",
        "Availability",
        "Response"
      ],
      "examples": [
        [
          "Morgan Vale",
          "Thursday morning",
          "Confirmed in demo"
        ]
      ],
      "action": "Record meeting booking",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A person participating in the meeting or demo, with their role and expected contribution.",
        "The times the attendee has offered or accepted, interpreted using the meeting timezone.",
        "The attendee's response or the team's answer to an objection, depending on this record. Retain the actual response and its context."
      ],
      "outputHelp": "The output from “Book the meeting”, prepared by SDR. It captures a confirmed meeting. Choose a local meeting time, duration and timezone; track attendance and booking state. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Meeting booking workspace. Each record captures Attendee, Availability, Response. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S08-P02",
        "actions": [
          "Check internal calendars and propose customer-friendly time slots with explicit timezone and duration.",
          "Send a booking link or negotiate by email; treat a proposed time as tentative until the attendee confirms.",
          "Create the actual calendar event with agenda, meeting URL and necessary participants. Inspect RSVP state.",
          "Send reminders according to policy; reschedule or cancel the same event rather than leaving duplicate invitations.",
          "Record event ID, time/timezone, attendees and confirmed state for the prep team."
        ],
        "completion": "A saved timestamp in Slate is not a booking. Confirmation requires the real event and attendee acceptance or explicit written agreement.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 7,
            "step": 7,
            "title": "the list of warm responders for Stage 8",
            "fields": [
              "Handoff summary",
              "Optimization for non-responders"
            ],
            "columns": [
              "Responder",
              "Intent",
              "Conversation context",
              "Next owner"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 8,
            "step": 1,
            "title": "an engagement plan",
            "fields": [
              "Meeting goal",
              "Success definition",
              "Agenda"
            ],
            "columns": [
              "Attendee",
              "Role",
              "Contribution"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Customer availability and actual reply thread; authorized calendar/meeting access; recording permission or a notes-only plan.",
        "tools": [
          "mail",
          "calendar",
          "booking",
          "meeting"
        ],
        "future": "Add event references and RSVP history first; later use least-privilege calendar access and idempotent create/update/cancel operations."
      },
      "input": "an engagement plan"
    },
    {
      "number": 3,
      "title": "Build context & rapport angles",
      "owner": "AE, with research",
      "output": "a context pack",
      "activities": [
        "Pulls the latest on the person/company; drafts rapport openers; anticipates their questions and likely objections.",
        "Judgment call: what will resonate with this person."
      ],
      "sourceLine": 44,
      "editor": {
        "kind": "notebook",
        "title": "Rapport research notepad",
        "instructions": "Draft a natural opener, account context and anticipated questions using professional sources.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Rapport & context pack",
      "fields": [
        {
          "label": "Recent account context",
          "example": "Finance team expanding in fictional scenario.",
          "type": "textarea",
          "options": [],
          "help": "Relevant recent information about the company or person, with sources where available, to prepare for the conversation."
        },
        {
          "label": "Rapport opener",
          "example": "How has the team expansion changed your daily work?",
          "type": "textarea",
          "options": [],
          "help": "A natural opening question or observation that helps start the conversation respectfully. Keep it relevant to the professional context."
        },
        {
          "label": "Anticipated concerns",
          "example": "Disruption, integration effort and accuracy.",
          "type": "textarea",
          "options": [],
          "help": "Questions or objections you expect the customer to raise and should prepare to address without assuming they are confirmed objections."
        }
      ],
      "columns": [
        "Topic",
        "Source",
        "Why relevant"
      ],
      "examples": [
        [
          "Finance scaling",
          "Fictional reply thread",
          "Their stated interest"
        ]
      ],
      "action": "Publish context pack",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The subject to discuss or investigate during preparation or the meeting.",
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified.",
        "How this item connects to the offering, customer problem or stakeholder's responsibilities. Record the link that makes investigation worthwhile."
      ],
      "outputHelp": "The output from “Build context & rapport angles”, prepared by AE, with research. It captures a context pack. Draft a natural opener, account context and anticipated questions using professional sources. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Rapport research notepad. Each record captures Topic, Source, Why relevant. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S08-P03",
        "actions": [
          "Review the contact’s professional role, previous thread and current company news.",
          "Draft a relevant opener and likely questions using the documented opportunity, not personal/private facts.",
          "Record anticipated objections as hypotheses and attach source dates for time-sensitive details.",
          "Save a compact context pack the AE can scan just before the call."
        ],
        "completion": "Preparation is current, relevant and respectful; it does not substitute for asking the customer directly.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 7,
            "step": 7,
            "title": "the list of warm responders for Stage 8",
            "fields": [
              "Handoff summary",
              "Optimization for non-responders"
            ],
            "columns": [
              "Responder",
              "Intent",
              "Conversation context",
              "Next owner"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 8,
            "step": 1,
            "title": "an engagement plan",
            "fields": [
              "Meeting goal",
              "Success definition",
              "Agenda"
            ],
            "columns": [
              "Attendee",
              "Role",
              "Contribution"
            ],
            "purpose": "Reference the original Meeting agenda builder so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 8,
            "step": 2,
            "title": "a confirmed meeting",
            "fields": [
              "Meeting date & time",
              "Timezone",
              "Duration (minutes)",
              "Booking state",
              "Invite / reminder notes"
            ],
            "columns": [
              "Attendee",
              "Availability",
              "Response"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Customer availability and actual reply thread; authorized calendar/meeting access; recording permission or a notes-only plan.",
        "tools": [
          "linkedin",
          "website",
          "crm",
          "docs"
        ],
        "future": "Add meeting-linked research cards and concise briefing view alongside live notes, preserving original thread/source links."
      },
      "input": "a confirmed meeting"
    },
    {
      "number": 4,
      "title": "Prepare the briefing",
      "owner": "AE / SE",
      "output": "a meeting brief",
      "activities": [
        "Writes talking points, discovery questions, and the agenda; sends a pre-read to the customer if useful."
      ],
      "sourceLine": 49,
      "editor": {
        "kind": "planner",
        "title": "Meeting running order",
        "instructions": "Build timed agenda items with owners; prepare talking points and open discovery questions.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Meeting briefing studio",
      "fields": [
        {
          "label": "Talking points",
          "example": "Ask about the workflow before discussing solution capabilities.",
          "type": "textarea",
          "options": [],
          "help": "The key ideas to cover during the meeting. Use prompts that support listening rather than a script that overrides the customer's input."
        },
        {
          "label": "Discovery questions",
          "example": "Walk us through an invoice from receipt to approval. Where does it wait?",
          "type": "textarea",
          "options": [],
          "help": "Open questions used to learn how the customer works, where problems occur and what matters to them."
        },
        {
          "label": "Pre-read",
          "example": "Short agenda only; no unsupported savings claims.",
          "type": "textarea",
          "options": [],
          "help": "Material shared in advance to help participants prepare, such as an agenda or a short context document. This field stores the content or reference only."
        }
      ],
      "columns": [
        "Agenda item",
        "Minutes",
        "Owner"
      ],
      "examples": [
        [
          "Current workflow",
          "15",
          "Customer"
        ],
        [
          "Success and next step",
          "10",
          "AE"
        ]
      ],
      "action": "Publish meeting brief",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "A specific part of the meeting running order, with allocated time and an owner.",
        "The number of minutes allocated to this agenda item. Check that the agenda fits the overall meeting duration.",
        "The person or role accountable for the action, risk or deliverable. Name responsibility clearly enough for a handoff."
      ],
      "outputHelp": "The output from “Prepare the briefing”, prepared by AE / SE. It captures a meeting brief. Build timed agenda items with owners; prepare talking points and open discovery questions. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Meeting running order. Each record captures Agenda item, Minutes, Owner. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S08-P04",
        "actions": [
          "Turn the meeting goal into a timed agenda with owner per item.",
          "Write open questions and talking points; identify what the SE should explain and what should be learned from the customer.",
          "Prepare the pre-read or short deck and verify that claims and links match the approved evidence.",
          "Send the pre-read through approved email if useful, then log its message/version and finalize the internal brief."
        ],
        "completion": "The agenda fits the scheduled duration, includes listening time and ends with a next-step discussion.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 7,
            "step": 7,
            "title": "the list of warm responders for Stage 8",
            "fields": [
              "Handoff summary",
              "Optimization for non-responders"
            ],
            "columns": [
              "Responder",
              "Intent",
              "Conversation context",
              "Next owner"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 8,
            "step": 1,
            "title": "an engagement plan",
            "fields": [
              "Meeting goal",
              "Success definition",
              "Agenda"
            ],
            "columns": [
              "Attendee",
              "Role",
              "Contribution"
            ],
            "purpose": "Reference the original Meeting agenda builder so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 8,
            "step": 2,
            "title": "a confirmed meeting",
            "fields": [
              "Meeting date & time",
              "Timezone",
              "Duration (minutes)",
              "Booking state",
              "Invite / reminder notes"
            ],
            "columns": [
              "Attendee",
              "Availability",
              "Response"
            ],
            "purpose": "Reference the original Meeting booking workspace so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 8,
            "step": 3,
            "title": "a context pack",
            "fields": [
              "Recent account context",
              "Rapport opener",
              "Anticipated concerns"
            ],
            "columns": [
              "Topic",
              "Source",
              "Why relevant"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Customer availability and actual reply thread; authorized calendar/meeting access; recording permission or a notes-only plan.",
        "tools": [
          "docs",
          "slides",
          "mail",
          "crm"
        ],
        "future": "Add agenda timing totals, question-guide templates and pre-read version/send references instead of merely a text description."
      },
      "input": "a context pack"
    },
    {
      "number": 5,
      "title": "Run the meeting",
      "owner": "AE leads, SE assists",
      "output": "meeting notes",
      "activities": [
        "Hosts the conversation: builds rapport, follows the agenda, asks discovery questions, listens, handles questions.",
        "Someone takes notes and logs action items (often with consent to record).",
        "Judgment call: reading the room, when to go deeper, when to pull back."
      ],
      "sourceLine": 53,
      "editor": {
        "kind": "notebook",
        "title": "Meeting notes & action pad",
        "instructions": "Capture notes and customer quotes on separate pages, timestamp observations, and assign follow-up actions.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Live conversation notebook",
      "fields": [
        {
          "label": "Recording permission",
          "example": "Notes only",
          "type": "select",
          "options": [
            "Notes only",
            "Explicit consent recorded"
          ],
          "help": "Whether the session is notes-only or explicit permission to record has been obtained and recorded. This app never records a call or obtains consent itself."
        },
        {
          "label": "Meeting notes",
          "example": "Morgan described manual matching and agreed to share an anonymized workflow.",
          "type": "textarea",
          "options": [],
          "help": "What was actually discussed or observed in the session. Attribute statements to speakers and separate them from your interpretation."
        },
        {
          "label": "Customer quotes",
          "example": "We spend too much time matching exceptions.",
          "type": "textarea",
          "options": [],
          "help": "The customer's exact words with speaker and source context. Do not silently rewrite a quote as a stronger claim."
        }
      ],
      "columns": [
        "Action",
        "Owner",
        "Due date"
      ],
      "examples": [
        [
          "Share anonymized process outline",
          "Morgan",
          "2027-01-09"
        ],
        [
          "Send recap",
          "AE",
          "2027-01-07"
        ]
      ],
      "action": "Capture meeting notes",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The concrete action needed to resolve an issue or move work forward. Make it specific enough to assign and verify.",
        "The person or role accountable for the action, risk or deliverable. Name responsibility clearly enough for a handoff.",
        "When an action should be completed or the event that triggers it. Include an explicit date or clearly defined trigger."
      ],
      "outputHelp": "The output from “Run the meeting”, prepared by AE leads, SE assists. It captures meeting notes. Capture notes and customer quotes on separate pages, timestamp observations, and assign follow-up actions. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Meeting notes & action pad. Each record captures Action, Owner, Due date. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S08-P05",
        "actions": [
          "Open the brief and confirm attendees and purpose at the start of the call.",
          "Ask permission before recording/transcription where required; if unavailable, proceed with careful attributed notes only.",
          "Follow the agenda while asking follow-up questions based on what is said; separate direct quotes from interpretations.",
          "Log action items as they arise with owner/date and read the agreed next actions back before ending.",
          "Afterward save notes/transcript references in approved storage and correct transcription errors against the recording only if authorized."
        ],
        "completion": "The record states who said what, what remains uncertain and what was agreed. No unsupported automatic summary is treated as the customer’s words.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 7,
            "step": 7,
            "title": "the list of warm responders for Stage 8",
            "fields": [
              "Handoff summary",
              "Optimization for non-responders"
            ],
            "columns": [
              "Responder",
              "Intent",
              "Conversation context",
              "Next owner"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 8,
            "step": 1,
            "title": "an engagement plan",
            "fields": [
              "Meeting goal",
              "Success definition",
              "Agenda"
            ],
            "columns": [
              "Attendee",
              "Role",
              "Contribution"
            ],
            "purpose": "Reference the original Meeting agenda builder so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 8,
            "step": 2,
            "title": "a confirmed meeting",
            "fields": [
              "Meeting date & time",
              "Timezone",
              "Duration (minutes)",
              "Booking state",
              "Invite / reminder notes"
            ],
            "columns": [
              "Attendee",
              "Availability",
              "Response"
            ],
            "purpose": "Reference the original Meeting booking workspace so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 8,
            "step": 3,
            "title": "a context pack",
            "fields": [
              "Recent account context",
              "Rapport opener",
              "Anticipated concerns"
            ],
            "columns": [
              "Topic",
              "Source",
              "Why relevant"
            ],
            "purpose": "Reference the original Rapport research notepad so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 8,
            "step": 4,
            "title": "a meeting brief",
            "fields": [
              "Talking points",
              "Discovery questions",
              "Pre-read"
            ],
            "columns": [
              "Agenda item",
              "Minutes",
              "Owner"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Customer availability and actual reply thread; authorized calendar/meeting access; recording permission or a notes-only plan.",
        "tools": [
          "meeting",
          "docs",
          "crm"
        ],
        "future": "Add live note timestamps, attendee attribution, consent evidence and action extraction controlled by the human; keep recording external unless secure integration is approved."
      },
      "input": "a meeting brief"
    },
    {
      "number": 6,
      "title": "Capture the outcome",
      "owner": "AE",
      "output": "an engagement outcome",
      "activities": [
        "Classifies: advance / nurture / disqualify. Extracts the real pains and signals heard. Updates the CRM. Drafts a follow-up.",
        "Judgment call: honest read of where the deal actually stands."
      ],
      "sourceLine": 59,
      "editor": {
        "kind": "inbox",
        "title": "Engagement disposition desk",
        "instructions": "Read the captured outcome evidence, choose advance/nurture/disqualify, then write the follow-up.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Engagement outcome assessment",
      "fields": [
        {
          "label": "Outcome",
          "example": "Advance",
          "type": "select",
          "options": [
            "Advance",
            "Nurture",
            "Disqualify"
          ],
          "help": "The disposition after the meeting: advance, nurture or disqualify. Base it on actual intent and agreed next steps."
        },
        {
          "label": "Evidence of intent",
          "example": "Customer agreed to share process outline and book a deeper session.",
          "type": "textarea",
          "options": [],
          "help": "Statements or actions showing the customer's willingness to move forward. Distinguish concrete commitments from politeness."
        },
        {
          "label": "Follow-up draft",
          "example": "Thank you. We will map the workflow together next week.",
          "type": "textarea",
          "options": [],
          "help": "The recap or response prepared after the meeting, including agreed actions, owners and dates. It is not sent from this prototype."
        }
      ],
      "columns": [
        "Signal",
        "Interpretation",
        "Confidence"
      ],
      "examples": [
        [
          "Process outline offered",
          "Willingness to investigate",
          "Medium"
        ]
      ],
      "action": "Record engagement outcome",
      "choices": [
        "Advance",
        "Nurture",
        "Disqualify",
        "Needs rework"
      ],
      "columnHelp": [
        "An observation supporting the engagement assessment. Explain its meaning separately instead of assuming it proves buying intent.",
        "The team's meaning assigned to the observed signal. Separate the inference from what the customer actually said or did.",
        "How certain the team is about this claim, estimate or identity match and the basis for that confidence."
      ],
      "outputHelp": "The output from “Capture the outcome”, prepared by AE. It captures an engagement outcome. Read the captured outcome evidence, choose advance/nurture/disqualify, then write the follow-up. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Engagement disposition desk. Each record captures Signal, Interpretation, Confidence. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S08-P06",
        "actions": [
          "Review notes and commitments, identifying explicit intent, objections and real pains heard.",
          "Choose advance, nurture or disqualify with a reason and evidence reference.",
          "Update the correct CRM opportunity/contact stage, retaining the old state and any nurture date.",
          "Draft a recap that accurately reflects what was agreed and flags unresolved questions."
        ],
        "completion": "Politeness is not buying intent; an absent next step is a gap. Nurture/disqualified outcomes do not enter Problem Discovery automatically.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 7,
            "step": 7,
            "title": "the list of warm responders for Stage 8",
            "fields": [
              "Handoff summary",
              "Optimization for non-responders"
            ],
            "columns": [
              "Responder",
              "Intent",
              "Conversation context",
              "Next owner"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 8,
            "step": 1,
            "title": "an engagement plan",
            "fields": [
              "Meeting goal",
              "Success definition",
              "Agenda"
            ],
            "columns": [
              "Attendee",
              "Role",
              "Contribution"
            ],
            "purpose": "Reference the original Meeting agenda builder so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 8,
            "step": 4,
            "title": "a meeting brief",
            "fields": [
              "Talking points",
              "Discovery questions",
              "Pre-read"
            ],
            "columns": [
              "Agenda item",
              "Minutes",
              "Owner"
            ],
            "purpose": "Reference the original Meeting running order so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 8,
            "step": 5,
            "title": "meeting notes",
            "fields": [
              "Recording permission",
              "Meeting notes",
              "Customer quotes"
            ],
            "columns": [
              "Action",
              "Owner",
              "Due date"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Customer availability and actual reply thread; authorized calendar/meeting access; recording permission or a notes-only plan.",
        "tools": [
          "crm",
          "docs",
          "mail"
        ],
        "future": "Add record-level disposition, supporting quote references, nurture reminders and CRM update audit history."
      },
      "input": "meeting notes"
    },
    {
      "number": 7,
      "title": "Follow up & hand off",
      "owner": "AE + Manager",
      "output": "the engagement record for Stage 9",
      "activities": [
        "Manager sanity-checks the notes and next step. AE sends the follow-up and confirms the next action.",
        "If advancing, routes to the next stage (Problem Discovery) with the relationship + what we learned."
      ],
      "sourceLine": 64,
      "editor": {
        "kind": "document",
        "title": "Relationship & next-action brief",
        "instructions": "Write the manager review and a specific next action with an owner and date.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Relationship handoff desk",
      "fields": [
        {
          "label": "Manager review",
          "example": "Next action is specific; do not equate engagement with budget.",
          "type": "textarea",
          "options": [],
          "help": "The manager's assessment of the meeting outcome and next step, including concerns about over-optimistic interpretations."
        },
        {
          "label": "Confirmed next action",
          "example": "Run a process-mapping workshop",
          "type": "text",
          "options": [],
          "help": "The specific next action agreed with the customer. It should be concrete enough to assign and track."
        },
        {
          "label": "Next-action owner & date",
          "example": "AE / 2027-01-12",
          "type": "text",
          "options": [],
          "help": "The person responsible for the agreed action and when it is due. Record both so the commitment is actionable."
        }
      ],
      "columns": [
        "Contact",
        "Relationship context",
        "Discovery focus"
      ],
      "examples": [
        [
          "Morgan Vale",
          "Interested in workflow comparison",
          "Invoice matching and exception handling"
        ]
      ],
      "action": "Publish engagement record",
      "choices": [
        "Advance",
        "Nurture",
        "Disqualify",
        "Needs rework"
      ],
      "columnHelp": [
        "The individual involved in this record. Attach them to the correct account and avoid treating a fictional demo identity as a verified person.",
        "Relevant prior discussion and relationship history needed by the next owner to continue appropriately.",
        "The process or problem the next discovery conversation should investigate."
      ],
      "outputHelp": "The output from “Follow up & hand off”, prepared by AE + Manager. It captures the engagement record for Stage 9. Write the manager review and a specific next action with an owner and date. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Relationship & next-action brief. Each record captures Contact, Relationship context, Discovery focus. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S08-P07",
        "actions": [
          "Manager reviews the notes, outcome and proposed next action against the actual commitments.",
          "AE sends the approved recap in the existing thread and captures its message ID.",
          "Confirm the customer’s next action or booking; if not confirmed, record waiting/nurture instead of inventing agreement.",
          "For advancing relationships package notes, thread, people involved and initial problems into the Stage 9 handoff."
        ],
        "completion": "A specific owner/action/date and actual customer acknowledgment support advancement; a merely drafted recap does not count as sent.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 7,
            "step": 7,
            "title": "the list of warm responders for Stage 8",
            "fields": [
              "Handoff summary",
              "Optimization for non-responders"
            ],
            "columns": [
              "Responder",
              "Intent",
              "Conversation context",
              "Next owner"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 8,
            "step": 1,
            "title": "an engagement plan",
            "fields": [
              "Meeting goal",
              "Success definition",
              "Agenda"
            ],
            "columns": [
              "Attendee",
              "Role",
              "Contribution"
            ],
            "purpose": "Reference the original Meeting agenda builder so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 8,
            "step": 2,
            "title": "a confirmed meeting",
            "fields": [
              "Meeting date & time",
              "Timezone",
              "Duration (minutes)",
              "Booking state",
              "Invite / reminder notes"
            ],
            "columns": [
              "Attendee",
              "Availability",
              "Response"
            ],
            "purpose": "Reference the original Meeting booking workspace so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 8,
            "step": 5,
            "title": "meeting notes",
            "fields": [
              "Recording permission",
              "Meeting notes",
              "Customer quotes"
            ],
            "columns": [
              "Action",
              "Owner",
              "Due date"
            ],
            "purpose": "Reference the original Meeting notes & action pad so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-6",
            "kind": "local",
            "stage": 8,
            "step": 6,
            "title": "an engagement outcome",
            "fields": [
              "Outcome",
              "Evidence of intent",
              "Follow-up draft"
            ],
            "columns": [
              "Signal",
              "Interpretation",
              "Confidence"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Customer availability and actual reply thread; authorized calendar/meeting access; recording permission or a notes-only plan.",
        "tools": [
          "docs",
          "crm",
          "mail",
          "calendar"
        ],
        "future": "Add follow-up send references and next-action confirmation separate from local approval, with an acceptance queue for discovery."
      },
      "input": "an engagement outcome"
    }
  ],
  "sections": {
    "1": "| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **Account exec (AE)** | The relationship | Books, runs the meeting, owns next steps |\n| **SDR** | The scheduler | Coordinates times, sends invites |\n| **Solutions engineer (SE)** (optional) | Technical support | Joins for technical conversations |\n| **Sales manager** | The coach | Reviews prep and outcomes |",
    "2": "**What starts the work:** a positive responder + the message thread from Customer Outreach (Stage 7).\n\n**What humans gather first:**\n- Who replied and what they said.\n- The meeting goal (intro, discovery, demo).\n- Availability/calendars, an agenda, any materials to send ahead.\n- Who should attend from our side.",
    "4": "```\nAE --(engagement plan)--> SDR --(confirmed meeting)-->\nAE --(context pack)--> AE/SE --(meeting brief)-->\nAE+SE --(meeting notes)--> AE --(engagement outcome)-->\nAE+Manager --(follow-up + next step)--> STAGE 9\n```\n\n- **Into this stage:** positive responder + thread (from Customer Outreach).\n- **Out of this stage:** a booked/held meeting, captured outcome, and relationship context, delivered to **Problem Discovery** (if advancing).",
    "5": "1. **How hard to push** on the first call.\n2. **What will resonate** with this specific person.\n3. **Reading the room** live and adapting.\n4. **Honest read** of whether the deal is advancing.\n5. **The right next step** to propose.",
    "6": "| Tools | Artifacts produced |\n|-------|--------------------|\n| CRM, calendar | Engagement plan |\n| Calendar, email, scheduler | Confirmed meeting |\n| LinkedIn, news, CRM | Context pack |\n| Doc/brief template | Meeting brief |\n| Video platform, note-taker/transcription | Meeting notes |\n| CRM | Engagement outcome + follow-up |",
    "7": "**Manager review** - catches an over-optimistic read or a weak next step.\n- **Consent to record** - keeps note-taking legitimate.\n- **Clear next step** - \"no clear next action\" is the silent deal-killer humans watch for.\n- **Common failure modes:** no agenda, talking not listening, fuzzy next steps, over-reading politeness as buying intent.",
    "8": "| Human activity | Could become agent |\n|----------------|--------------------|\n| Setting the goal | Intake agent |\n| Booking | Scheduler agent |\n| Building context | Research agents |\n| Preparing the brief | Prep agent |\n| In-meeting support/notes | Assistant agent (human still leads) |\n| Capturing the outcome | Outcome agent |\n| Follow-up & routing | Critic/reporting agent |\n\n> Most of this stage is automatable *around* the meeting (schedule, prep, capture), but the meeting itself stays human-led - the agent assists, the human talks."
  },
  "branches": [
    {
      "fromStep": 2,
      "to": "S2",
      "condition": "Reschedule"
    },
    {
      "fromStep": 6,
      "to": "HOLD",
      "condition": "Nurture"
    },
    {
      "fromStep": 6,
      "to": "STOP",
      "condition": "Disqualify"
    }
  ]
};
