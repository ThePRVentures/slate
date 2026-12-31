window.WORKFLOW = {
  "number": 7,
  "slug": "07-customer-outreach-human-flow",
  "title": "Customer Outreach",
  "goal": "Humans write and send personalized messages to the target contacts to start a conversation - and manage the back-and-forth until someone responds positively.",
  "sourceFile": "07-customer-outreach-human-flow.md",
  "source": "# Customer Outreach - The Human Working Model\n\n> **Stage 7 of the Complete Customer Lifecycle**\n> **What it achieves:** Humans **write and send personalized messages** to the target contacts to start a conversation - and manage the back-and-forth until someone responds positively.\n\nDescribed so each human role can later become an independent agent.\n\n---\n\n## 1. The humans involved (roles)\n\n| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **SDR / salesperson** | The outreacher | Writes, sends, follows up, handles replies |\n| **Account owner** | Owns the angle | Approves the messaging angle and offer |\n| **Marketing/copy** (optional) | Wordsmith | Sharpens the message and brand voice |\n| **Compliance/manager** | The guardrail | Approves templates, enforces rules |\n\n---\n\n## 2. Trigger & inputs\n\n**What starts the work:** the stakeholder map + buying context from Contact Discovery (Stage 6).\n\n**What humans gather first:**\n- Who to contact and the pain/value angle for each.\n- Which channels to use (email, LinkedIn, phone) and the brand voice.\n- How many touches over how many days (the cadence).\n- Any assets (a case study, a calendar link) and the main call-to-action (usually \"book a meeting\").\n- Compliance rules (opt-out, no spam, respect quiet hours).\n\n---\n\n## 3. The human workflow, step by step\n\n### Step 1 - Plan the outreach (SDR + Account owner)\n- Decide the angle per contact, channel mix, cadence, and the CTA.\n- **Judgment call:** what hook will make *this* person care.\n- **Produces:** an outreach plan. **Hands to:** the SDR.\n\n### Step 2 - Research each person for personalization (SDR)\n- Finds a genuine hook per contact: a recent post, a job change, company news - tied to the pain.\n- **Judgment call:** which detail is relevant and not creepy.\n- **Produces:** personalization notes. **Hands to:** writing.\n\n### Step 3 - Write the messages (SDR / Copy)\n- Drafts the full sequence: first touch, follow-ups, across channels. Each ends with the CTA and includes required compliance bits (unsubscribe).\n- **Judgment call:** tone, length, how direct to be.\n- **Produces:** draft messages. **Hands to:** review.\n\n### Step 4 - Review for quality & compliance (Manager/Compliance)\n- Checks claims are true, the opt-out is present, it won't look like spam, and it reads well.\n- Approves templates to go live.\n- **Produces:** approved messages. **Hands to:** sending.\n\n### Step 5 - Schedule & send (SDR)\n- Sends the first touches respecting cadence, quiet hours, and volume limits; logs each send.\n- **Judgment call:** timing - when is this person likely to read it.\n- **Produces:** a send log. **Hands to:** monitoring (themselves).\n\n### Step 6 - Monitor & triage replies (SDR)\n- Watches opens, clicks, bounces, replies, opt-outs.\n- Classifies each reply: interested / not now / objection / unsubscribe. **Stops the sequence immediately** on a reply or opt-out.\n- **Judgment call:** reading intent (\"maybe later\" vs. a soft yes).\n- **Produces:** categorized responses. **Hands to:** optimization/handoff.\n\n### Step 7 - Optimize & hand off (SDR + Account owner)\n- Tweaks weak messaging (tries a different subject line/angle) for non-responders.\n- Routes **positive responders** to the next stage (Customer Engagement) to book a real conversation.\n- **Produces:** the list of warm responders for Stage 8.\n\n---\n\n## 4. Handoffs (who passes what to whom)\n\n```\nSDR+Owner --(outreach plan)--> SDR --(personalization notes)-->\nSDR/Copy --(draft messages)--> Compliance --(approved messages)-->\nSDR --(send log)--> SDR --(categorized responses)-->\nSDR+Owner --(warm responders)--> STAGE 8\n```\n\n- **Into this stage:** stakeholder map + buying context (from Contact Discovery).\n- **Out of this stage:** positive responders ready to engage, delivered to **Customer Engagement**.\n\n---\n\n## 5. The judgment calls (the hard-to-automate core)\n\n1. **The hook** that makes this specific person care.\n2. **Relevant vs. creepy** personalization.\n3. **Tone, length, directness** of the message.\n4. **Send timing.**\n5. **Reading reply intent** (soft yes vs. polite brush-off).\n6. **When to tweak messaging vs. move on.**\n\n---\n\n## 6. Tools humans use & artifacts they produce\n\n| Tools | Artifacts produced |\n|-------|--------------------|\n| CRM / sequencer, stakeholder map | Outreach plan |\n| LinkedIn, news | Personalization notes |\n| Email/LinkedIn, templates | Draft messages |\n| Spam checker, compliance review | Approved messages |\n| Email/LinkedIn/phone, sequencer | Send log |\n| Inbox, CRM | Categorized responses + warm responders |\n\n---\n\n## 7. How humans catch mistakes (quality checks / failure modes)\n\n- **Template approval** - stops false claims and spammy copy going out.\n- **Opt-out respect** - honoring unsubscribes is mandatory and reputation-critical.\n- **Auto-stop on reply** - avoids the embarrassing \"ignoring your reply\" follow-up.\n- **Common failure modes:** generic blasts, over-personalized/creepy notes, missing opt-outs, hammering people too frequently, misreading a polite no as a yes.\n\n---\n\n## 8. Agent-conversion map\n\n| Human activity | Could become agent |\n|----------------|--------------------|\n| Planning outreach | Intake agent |\n| Personalization research | Research agents |\n| Writing sequences | Copy agent |\n| Compliance review | Compliance agent |\n| Scheduling & sending | Scheduler agent |\n| Monitoring replies | Monitor agent |\n| Optimizing & routing | Optimizer/reporting agent |\n\n> The SDR's \"plan -> personalize -> write -> send -> watch -> adjust\" loop is an event-driven outreach pipeline with a template-approval gate.\n\n",
  "steps": [
    {
      "number": 1,
      "title": "Plan the outreach",
      "owner": "SDR + Account owner",
      "output": "an outreach plan",
      "activities": [
        "Decide the angle per contact, channel mix, cadence, and the CTA.",
        "Judgment call: what hook will make this person care."
      ],
      "sourceLine": 36,
      "editor": {
        "kind": "planner",
        "title": "Outreach cadence timeline",
        "instructions": "Order touches by day and channel with a purpose for each; retain timing and volume guardrails.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Outreach sequence planner",
      "fields": [
        {
          "label": "Contact-specific hook",
          "example": "Ask about manual invoice matching, without claiming a confirmed pain.",
          "type": "textarea",
          "options": [],
          "help": "The professional detail that makes your message relevant to this contact. Connect it to a plausible problem without claiming unconfirmed pain."
        },
        {
          "label": "Call to action",
          "example": "Would a 20-minute workflow conversation be useful?",
          "type": "text",
          "options": [],
          "help": "The concrete next action requested from the recipient, such as a short conversation. Make it clear and proportionate to the relationship."
        },
        {
          "label": "Maximum touches",
          "example": 3,
          "type": "number",
          "options": [],
          "help": "The maximum number of outreach attempts in the planned sequence. Replies, opt-outs and channel failures can require stopping earlier."
        },
        {
          "label": "Cadence span (days)",
          "example": 12,
          "type": "number",
          "options": [],
          "help": "The total number of days over which the outreach sequence is planned. Individual touch timing belongs in the sequence records."
        },
        {
          "label": "Timing & volume rules",
          "example": "Business hours in recipient timezone; stop immediately on reply or opt-out.",
          "type": "textarea",
          "options": [],
          "help": "Allowed sending hours, recipient timezone, daily limits and stop conditions for outreach. The prototype records these rules but sends nothing."
        }
      ],
      "columns": [
        "Touch",
        "Day",
        "Channel",
        "Purpose"
      ],
      "examples": [
        [
          "1",
          "1",
          "Simulated email",
          "Open a relevant conversation"
        ],
        [
          "2",
          "5",
          "Simulated email",
          "Offer useful context"
        ],
        [
          "3",
          "12",
          "Simulated email",
          "Close the loop"
        ]
      ],
      "action": "Publish outreach plan",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The numbered attempt in an outreach cadence, such as first contact or a later follow-up.",
        "The planned day in the outreach cadence. It is relative to the sequence start, not a calendar date.",
        "The means of communication, such as work email, phone or a professional network, subject to verification and permission.",
        "What this action is intended to achieve and why it belongs in the sequence or plan."
      ],
      "outputHelp": "The output from “Plan the outreach”, prepared by SDR + Account owner. It captures an outreach plan. Order touches by day and channel with a purpose for each; retain timing and volume guardrails. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Outreach cadence timeline. Each record captures Touch, Day, Channel, Purpose. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S07-P01",
        "actions": [
          "Read the approved stakeholder map, value angle and channel restrictions for each contact.",
          "Create an ordered cadence with touch number, channel, relative day, purpose and CTA.",
          "Set maximum touches, business-hour windows, timezone and immediate-stop conditions for reply/opt-out/bounce.",
          "Review the contact-specific approach with the account owner; keep the cadence as a plan, not enrollment in a live campaign."
        ],
        "completion": "Only approved targets/channels enter the plan. A valid sequence cannot authorize contacting a previously blocked person.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 6,
            "step": 7,
            "title": "the stakeholder map for Stage 7",
            "fields": [
              "Approved entry strategy",
              "Secondary coverage"
            ],
            "columns": [
              "Person",
              "Priority",
              "Value angle",
              "Allowed demo channel"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          }
        ],
        "supplies": "Authorized work mailbox or sequencer; current channel permissions and suppression state; sender identity and recipient timezone.",
        "tools": [
          "crm",
          "docs",
          "sheets",
          "sequencer"
        ],
        "future": "Add contact-specific cadence records and policy-aware scheduling, with live enrollment disabled until mailbox, permission and stop-event controls exist."
      },
      "input": "What starts the work: the stakeholder map + buying context from Contact Discovery (Stage 6).\n\nWhat humans gather first:\n- Who to contact and the pain/value angle for each.\n- Which channels to use (email, LinkedIn, phone) and the brand voice.\n- How many touches over how many days (the cadence).\n- Any assets (a case study, a calendar link) and the main call-to-action (usually \"book a meeting\").\n- Compliance rules (opt-out, no spam, respect quiet hours)."
    },
    {
      "number": 2,
      "title": "Research each person for personalization",
      "owner": "SDR",
      "output": "personalization notes",
      "activities": [
        "Finds a genuine hook per contact: a recent post, a job change, company news - tied to the pain.",
        "Judgment call: which detail is relevant and not creepy."
      ],
      "sourceLine": 41,
      "editor": {
        "kind": "evidence",
        "title": "Professional personalization cards",
        "instructions": "Collect relevant professional hooks, their sources and the connection to the proposed pain.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Personalization research cards",
      "fields": [
        {
          "label": "Relevance boundary",
          "example": "Use professional context only; do not use sensitive or personal details.",
          "type": "textarea",
          "options": [],
          "help": "Limits on personalization so it stays useful and professional. Exclude sensitive, intrusive or unrelated personal information."
        }
      ],
      "columns": [
        "Person",
        "Professional hook",
        "Source",
        "Pain connection"
      ],
      "examples": [
        [
          "Morgan Vale",
          "Finance team expansion",
          "Fictional company update",
          "Ask about scaling finance workflows"
        ]
      ],
      "action": "Publish personalization notes",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The individual involved in this record. Attach them to the correct account and avoid treating a fictional demo identity as a verified person.",
        "A relevant professional fact used to personalize the message, with a source and without intrusive personal information.",
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified.",
        "How the personalization detail connects to the suspected problem being discussed."
      ],
      "outputHelp": "The output from “Research each person for personalization”, prepared by SDR. It captures personalization notes. Collect relevant professional hooks, their sources and the connection to the proposed pain. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Professional personalization cards. Each record captures Person, Professional hook, Source, Pain connection. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S07-P02",
        "actions": [
          "Read the person’s current professional role and relevant public company news or posts.",
          "Select one genuinely relevant hook linked to the opportunity, not a personal detail merely available online.",
          "Capture source URL/date and a short relevance explanation for the message writer.",
          "If no safe hook exists, use a direct professional question rather than invented personalization."
        ],
        "completion": "The note is professional, current and source-linked; it does not expose private or sensitive facts or imply surveillance.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 6,
            "step": 7,
            "title": "the stakeholder map for Stage 7",
            "fields": [
              "Approved entry strategy",
              "Secondary coverage"
            ],
            "columns": [
              "Person",
              "Priority",
              "Value angle",
              "Allowed demo channel"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 7,
            "step": 1,
            "title": "an outreach plan",
            "fields": [
              "Contact-specific hook",
              "Call to action",
              "Maximum touches",
              "Cadence span (days)",
              "Timing & volume rules"
            ],
            "columns": [
              "Touch",
              "Day",
              "Channel",
              "Purpose"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Authorized work mailbox or sequencer; current channel permissions and suppression state; sender identity and recipient timezone.",
        "tools": [
          "linkedin",
          "website",
          "search",
          "docs"
        ],
        "future": "Add per-contact hook/evidence cards and reusable approved account context, with sensitive-data warnings."
      },
      "input": "an outreach plan"
    },
    {
      "number": 3,
      "title": "Write the messages",
      "owner": "SDR / Copy",
      "output": "draft messages",
      "activities": [
        "Drafts the full sequence: first touch, follow-ups, across channels. Each ends with the CTA and includes required compliance bits (unsubscribe).",
        "Judgment call: tone, length, how direct to be."
      ],
      "sourceLine": 46,
      "editor": {
        "kind": "message",
        "title": "Outreach message writing desk",
        "instructions": "Write a subject and sequence messages, preview the exact copy, and include opt-out instructions.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Sequence message composer",
      "fields": [
        {
          "label": "Subject",
          "example": "A question about invoice matching at Northstar",
          "type": "text",
          "options": [],
          "help": "The email subject line shown before the message body. It should accurately describe the reason for writing, not imply a false prior relationship."
        },
        {
          "label": "First-touch message",
          "example": "Hi Morgan, your finance-team expansion caught my attention. How are you handling invoice matching today? Would a 20-minute workflow conversation help? Reply STOP to opt out.",
          "type": "textarea",
          "options": [],
          "help": "The initial outreach copy the recipient would read, including the relevant hook, proposed value and requested next action."
        },
        {
          "label": "Follow-up message",
          "example": "Sharing a sample exception-review workflow. Is this relevant to your team? Reply STOP to opt out.",
          "type": "textarea",
          "options": [],
          "help": "The copy for a later permitted touch. It should add relevant context and must not continue after a reply or opt-out."
        },
        {
          "label": "Opt-out instructions",
          "example": "Reply STOP to opt out.",
          "type": "text",
          "options": [],
          "help": "How the recipient can ask not to be contacted again. Make the instruction clear; writing it here does not operate a real suppression system."
        }
      ],
      "columns": [
        "Touch",
        "Channel",
        "CTA",
        "Claim source"
      ],
      "examples": [
        [
          "1",
          "Simulated email",
          "20-minute conversation",
          "Fictional company update"
        ]
      ],
      "action": "Save message sequence",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The numbered attempt in an outreach cadence, such as first contact or a later follow-up.",
        "The means of communication, such as work email, phone or a professional network, subject to verification and permission.",
        "Call to action: the specific response or next step requested from the recipient.",
        "The traceable location of the evidence: a URL, document, transcript or identifiable record. A source reference alone does not make a claim verified."
      ],
      "outputHelp": "The output from “Write the messages”, prepared by SDR / Copy. It captures draft messages. Write a subject and sequence messages, preview the exact copy, and include opt-out instructions. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Outreach message writing desk. Each record captures Touch, Channel, CTA, Claim source. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S07-P03",
        "actions": [
          "Draft first touch and each follow-up separately with subject, recipient role, value angle and concrete CTA.",
          "Use the approved hook cautiously: ask about an unconfirmed workflow rather than declaring the recipient has a pain.",
          "Include the required sender identification and opt-out instruction according to the organization’s channel/jurisdiction policy.",
          "Read the draft aloud, remove unsupported claims and unnecessary attachments, and save a version for review without sending."
        ],
        "completion": "Every planned touch has readable copy and policy-required elements. A draft preview or spellcheck is not permission to send.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 6,
            "step": 7,
            "title": "the stakeholder map for Stage 7",
            "fields": [
              "Approved entry strategy",
              "Secondary coverage"
            ],
            "columns": [
              "Person",
              "Priority",
              "Value angle",
              "Allowed demo channel"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 7,
            "step": 1,
            "title": "an outreach plan",
            "fields": [
              "Contact-specific hook",
              "Call to action",
              "Maximum touches",
              "Cadence span (days)",
              "Timing & volume rules"
            ],
            "columns": [
              "Touch",
              "Day",
              "Channel",
              "Purpose"
            ],
            "purpose": "Reference the original Outreach cadence timeline so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 7,
            "step": 2,
            "title": "personalization notes",
            "fields": [
              "Relevance boundary"
            ],
            "columns": [
              "Person",
              "Professional hook",
              "Source",
              "Pain connection"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Authorized work mailbox or sequencer; current channel permissions and suppression state; sender identity and recipient timezone.",
        "tools": [
          "docs",
          "mail",
          "sequencer"
        ],
        "future": "Add per-contact/per-channel message versions, preview, required-copy checks and attachment references; retain manual author control."
      },
      "input": "personalization notes"
    },
    {
      "number": 4,
      "title": "Review for quality & compliance",
      "owner": "Manager/Compliance",
      "output": "approved messages",
      "activities": [
        "Checks claims are true, the opt-out is present, it won't look like spam, and it reads well.",
        "Approves templates to go live."
      ],
      "sourceLine": 51,
      "editor": {
        "kind": "review",
        "title": "Copy & compliance review",
        "instructions": "Check factual claims, tone and opt-out language beside the draft messages.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Message approval gate",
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
          "label": "Truthfulness & tone review",
          "example": "Message asks rather than assumes; fictional context clearly labeled.",
          "type": "textarea",
          "options": [],
          "help": "Checks that message claims are supported and that wording is appropriate, concise and respectful for the recipient."
        },
        {
          "label": "Opt-out & cadence review",
          "example": "Opt-out instruction present; capped cadence and quiet hours configured.",
          "type": "textarea",
          "options": [],
          "help": "Confirmation that opt-out language and sequence rules have been checked, including quiet hours, maximum touches and reply-stop behavior."
        }
      ],
      "columns": [
        "Message",
        "Claims checked",
        "Opt-out present",
        "Reviewer"
      ],
      "examples": [
        [
          "First touch",
          "Demo claims only",
          "Yes",
          "Demo manager"
        ]
      ],
      "action": "Approve simulated messages",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The message or sequence item this record refers to. It should identify the corresponding copy clearly.",
        "The outcome of reviewing message assertions against supporting evidence so unverified claims are not sent as facts.",
        "Whether the message includes a clear way to stop further contact. Inclusion does not itself operate a real unsubscribe service.",
        "The person or role responsible for checking or approving this item. The prototype records a simulated review, not enforced authorization."
      ],
      "outputHelp": "The output from “Review for quality & compliance”, prepared by Manager/Compliance. It captures approved messages. Check factual claims, tone and opt-out language beside the draft messages. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Copy & compliance review. Each record captures Message, Claims checked, Opt-out present, Reviewer. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S07-P04",
        "actions": [
          "Review the exact message version against the source evidence, contact permission and planned cadence.",
          "Check opt-out, sender identity, relevant jurisdiction policy and whether claims overstate customer pain or proof.",
          "Use an approved mail deliverability checker if available as a technical signal only; it cannot certify legal compliance.",
          "Record reviewer, approved version, allowed recipients/channels and conditions. Any edit after approval must return for review."
        ],
        "completion": "Approval binds to specific copy and contact conditions. Block missing permission, deceptive claims or absent opt-out.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 6,
            "step": 7,
            "title": "the stakeholder map for Stage 7",
            "fields": [
              "Approved entry strategy",
              "Secondary coverage"
            ],
            "columns": [
              "Person",
              "Priority",
              "Value angle",
              "Allowed demo channel"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 7,
            "step": 1,
            "title": "an outreach plan",
            "fields": [
              "Contact-specific hook",
              "Call to action",
              "Maximum touches",
              "Cadence span (days)",
              "Timing & volume rules"
            ],
            "columns": [
              "Touch",
              "Day",
              "Channel",
              "Purpose"
            ],
            "purpose": "Reference the original Outreach cadence timeline so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-2",
            "kind": "local",
            "stage": 7,
            "step": 2,
            "title": "personalization notes",
            "fields": [
              "Relevance boundary"
            ],
            "columns": [
              "Person",
              "Professional hook",
              "Source",
              "Pain connection"
            ],
            "purpose": "Reference the original Professional personalization cards so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 7,
            "step": 3,
            "title": "draft messages",
            "fields": [
              "Subject",
              "First-touch message",
              "Follow-up message",
              "Opt-out instructions"
            ],
            "columns": [
              "Touch",
              "Channel",
              "CTA",
              "Claim source"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Authorized work mailbox or sequencer; current channel permissions and suppression state; sender identity and recipient timezone.",
        "tools": [
          "docs",
          "privacy",
          "crm",
          "mail"
        ],
        "future": "Add immutable approved-copy references, approval expiry and invalidation after changes; enforce role-controlled compliance review in a production backend."
      },
      "input": "draft messages"
    },
    {
      "number": 5,
      "title": "Schedule & send",
      "owner": "SDR",
      "output": "a send log",
      "activities": [
        "Sends the first touches respecting cadence, quiet hours, and volume limits; logs each send.",
        "Judgment call: timing - when is this person likely to read it."
      ],
      "sourceLine": 56,
      "editor": {
        "kind": "schedule",
        "title": "Simulated send schedule",
        "instructions": "Set a local date/time and timezone; inspect recipients and suppression state. Nothing is actually sent.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Simulated send scheduler",
      "fields": [
        {
          "label": "Recipient timezone",
          "example": "Europe/Amsterdam",
          "type": "text",
          "options": [],
          "help": "The timezone used to interpret the scheduled local date and time. Prefer a named region such as Europe/Amsterdam to avoid ambiguous offsets."
        },
        {
          "label": "Scheduled local time",
          "example": "2027-01-05 10:00",
          "type": "text",
          "options": [],
          "help": "The intended sending date and clock time in the recipient's specified timezone. This is a saved simulation, not a queued external email."
        },
        {
          "label": "Daily volume cap",
          "example": 20,
          "type": "number",
          "options": [],
          "help": "The maximum permitted outreach volume per day. It is a planning guardrail, not evidence that messages have been sent."
        },
        {
          "label": "Suppression state",
          "example": "Clear",
          "type": "select",
          "options": [
            "Clear",
            "Suppressed"
          ],
          "help": "Whether the target is clear for simulated outreach or suppressed. Suppressed contacts must not proceed to sending."
        },
        {
          "label": "Scheduling notes",
          "example": "No email will be sent. Record a simulated send only.",
          "type": "textarea",
          "options": [],
          "help": "Reasons for the chosen timing, restrictions and scheduling exceptions. No external service is scheduled by entering these notes."
        }
      ],
      "columns": [
        "Recipient",
        "Message",
        "Channel",
        "Send status"
      ],
      "examples": [
        [
          "Morgan Vale",
          "First touch",
          "Simulated email",
          "Queued for simulation"
        ]
      ],
      "action": "Record simulated send",
      "choices": [
        "Advance",
        "Needs rework",
        "Hold"
      ],
      "columnHelp": [
        "The individual involved in this record. Attach them to the correct account and avoid treating a fictional demo identity as a verified person.",
        "The message or sequence item this record refers to. It should identify the corresponding copy clearly.",
        "The means of communication, such as work email, phone or a professional network, subject to verification and permission.",
        "The recorded state of a simulated send, such as queued or completed locally. No real message is delivered by this application."
      ],
      "outputHelp": "The output from “Schedule & send”, prepared by SDR. It captures a send log. Set a local date/time and timezone; inspect recipients and suppression state. Nothing is actually sent. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Simulated send schedule. Each record captures Recipient, Message, Channel, Send status. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S07-P05",
        "actions": [
          "Immediately before sending, recheck suppression, recipient identity and that the chosen copy is the approved version.",
          "Select allowed local sending time and volume in the approved mailbox/sequencer; preview actual recipient, reply-to and links.",
          "The authorized human sends or schedules the message outside Slate, observing quiet hours and provider limits.",
          "Capture message ID, time/timezone, recipient, template version and send/result status. Cancel queued follow-ups if the contact status changes."
        ],
        "completion": "A queued entry is not a sent event. Failure or uncertain delivery is recorded accurately; no duplicate retry without checking provider state.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 6,
            "step": 7,
            "title": "the stakeholder map for Stage 7",
            "fields": [
              "Approved entry strategy",
              "Secondary coverage"
            ],
            "columns": [
              "Person",
              "Priority",
              "Value angle",
              "Allowed demo channel"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 7,
            "step": 1,
            "title": "an outreach plan",
            "fields": [
              "Contact-specific hook",
              "Call to action",
              "Maximum touches",
              "Cadence span (days)",
              "Timing & volume rules"
            ],
            "columns": [
              "Touch",
              "Day",
              "Channel",
              "Purpose"
            ],
            "purpose": "Reference the original Outreach cadence timeline so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 7,
            "step": 3,
            "title": "draft messages",
            "fields": [
              "Subject",
              "First-touch message",
              "Follow-up message",
              "Opt-out instructions"
            ],
            "columns": [
              "Touch",
              "Channel",
              "CTA",
              "Claim source"
            ],
            "purpose": "Reference the original Outreach message writing desk so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 7,
            "step": 4,
            "title": "approved messages",
            "fields": [
              "Compliance review",
              "Truthfulness & tone review",
              "Opt-out & cadence review"
            ],
            "columns": [
              "Message",
              "Claims checked",
              "Opt-out present",
              "Reviewer"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Authorized work mailbox or sequencer; current channel permissions and suppression state; sender identity and recipient timezone.",
        "tools": [
          "mail",
          "sequencer",
          "calendar",
          "crm"
        ],
        "future": "Add mailbox OAuth and an explicit final-send gate only after secure storage, idempotency and suppression sync. Until then, launch the client and log the actual external send."
      },
      "input": "approved messages"
    },
    {
      "number": 6,
      "title": "Monitor & triage replies",
      "owner": "SDR",
      "output": "categorized responses",
      "activities": [
        "Watches opens, clicks, bounces, replies, opt-outs.",
        "Classifies each reply: interested / not now / objection / unsubscribe. Stops the sequence immediately on a reply or opt-out.",
        "Judgment call: reading intent (\"maybe later\" vs. a soft yes)."
      ],
      "sourceLine": 61,
      "editor": {
        "kind": "inbox",
        "title": "Response triage desk",
        "instructions": "Read the reply and select its intent; any reply stops the sequence, and only explicit interest advances.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Reply triage inbox",
      "fields": [
        {
          "label": "Reply classification",
          "example": "Interested",
          "type": "select",
          "options": [
            "Interested",
            "Not now",
            "Objection",
            "Unsubscribe",
            "Bounce",
            "No reply"
          ],
          "help": "The intent category assigned to the actual response: interested, not now, objection, unsubscribe, bounce or no reply. Only explicit interest advances."
        },
        {
          "label": "Reply text",
          "example": "Yes, let us compare workflows next week.",
          "type": "textarea",
          "options": [],
          "help": "The received reply in the recipient's own words. Keep the original wording separate from your interpretation."
        },
        {
          "label": "Interpretation rationale",
          "example": "Explicit request for conversation, not inferred interest.",
          "type": "textarea",
          "options": [],
          "help": "Why the reply is classified that way. Quote the signals supporting the interpretation and acknowledge ambiguity."
        }
      ],
      "columns": [
        "Contact",
        "Event",
        "Sequence action"
      ],
      "examples": [
        [
          "Morgan Vale",
          "Positive reply (fictional)",
          "Stop further touches"
        ]
      ],
      "action": "Classify response",
      "choices": [
        "Advance",
        "Nurture",
        "Stop",
        "Needs rework"
      ],
      "columnHelp": [
        "The individual involved in this record. Attach them to the correct account and avoid treating a fictional demo identity as a verified person.",
        "The observed reply, bounce, opt-out or other outreach event being logged.",
        "What happens to the remaining outreach after an event. Replies and opt-outs stop further sequence touches."
      ],
      "outputHelp": "The output from “Monitor & triage replies”, prepared by SDR. It captures categorized responses. Read the reply and select its intent; any reply stops the sequence, and only explicit interest advances. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Response triage desk. Each record captures Contact, Event, Sequence action. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S07-P06",
        "actions": [
          "Open the actual reply thread and provider delivery events; do not treat open/click tracking as reliable proof of interest.",
          "On any reply, opt-out or relevant bounce stop/cancel the remaining sequence in the sending system first.",
          "Classify intent from the customer’s words and store the original reply plus reasoning. Route ambiguous replies to human review.",
          "Update suppression immediately for opt-outs and log stop time and affected sequence/message IDs; preserve legitimate service conversations separately."
        ],
        "completion": "No further automated follow-up is pending for a replied or opted-out contact. Only explicit interest proceeds; not-now is nurture, not a warm lead.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 6,
            "step": 7,
            "title": "the stakeholder map for Stage 7",
            "fields": [
              "Approved entry strategy",
              "Secondary coverage"
            ],
            "columns": [
              "Person",
              "Priority",
              "Value angle",
              "Allowed demo channel"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 7,
            "step": 1,
            "title": "an outreach plan",
            "fields": [
              "Contact-specific hook",
              "Call to action",
              "Maximum touches",
              "Cadence span (days)",
              "Timing & volume rules"
            ],
            "columns": [
              "Touch",
              "Day",
              "Channel",
              "Purpose"
            ],
            "purpose": "Reference the original Outreach cadence timeline so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 7,
            "step": 3,
            "title": "draft messages",
            "fields": [
              "Subject",
              "First-touch message",
              "Follow-up message",
              "Opt-out instructions"
            ],
            "columns": [
              "Touch",
              "Channel",
              "CTA",
              "Claim source"
            ],
            "purpose": "Reference the original Outreach message writing desk so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-4",
            "kind": "local",
            "stage": 7,
            "step": 4,
            "title": "approved messages",
            "fields": [
              "Compliance review",
              "Truthfulness & tone review",
              "Opt-out & cadence review"
            ],
            "columns": [
              "Message",
              "Claims checked",
              "Opt-out present",
              "Reviewer"
            ],
            "purpose": "Reference the original Copy & compliance review so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 7,
            "step": 5,
            "title": "a send log",
            "fields": [
              "Recipient timezone",
              "Scheduled local time",
              "Daily volume cap",
              "Suppression state",
              "Scheduling notes"
            ],
            "columns": [
              "Recipient",
              "Message",
              "Channel",
              "Send status"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Authorized work mailbox or sequencer; current channel permissions and suppression state; sender identity and recipient timezone.",
        "tools": [
          "mail",
          "sequencer",
          "crm"
        ],
        "future": "Add synchronized reply/bounce/opt-out events, audited stop actions and a shared suppression store. A static inbox label alone cannot safely control real sequences."
      },
      "input": "a send log"
    },
    {
      "number": 7,
      "title": "Optimize & hand off",
      "owner": "SDR + Account owner",
      "output": "the list of warm responders for Stage 8",
      "activities": [
        "Tweaks weak messaging (tries a different subject line/angle) for non-responders.",
        "Routes positive responders to the next stage (Customer Engagement) to book a real conversation."
      ],
      "sourceLine": 67,
      "editor": {
        "kind": "document",
        "title": "Warm responder handoff",
        "instructions": "Prepare a conversation brief with intent, context and the next owner.",
        "groupColumn": 0,
        "lanes": [],
        "merge": false
      },
      "workspace": "Warm responder routing",
      "fields": [
        {
          "label": "Handoff summary",
          "example": "Morgan asked for a workflow conversation next week.",
          "type": "textarea",
          "options": [],
          "help": "The essential context the next owner needs, including what the customer said and the agreed next action."
        },
        {
          "label": "Optimization for non-responders",
          "example": "Revisit relevance before any additional demo sequence.",
          "type": "textarea",
          "options": [],
          "help": "Changes worth testing for people who have not replied, within approved contact rules. Non-response is not interest or consent."
        }
      ],
      "columns": [
        "Responder",
        "Intent",
        "Conversation context",
        "Next owner"
      ],
      "examples": [
        [
          "Morgan Vale",
          "Interested",
          "Invoice workflow comparison",
          "Account executive"
        ]
      ],
      "action": "Hand off warm responder",
      "choices": [
        "Advance",
        "Nurture",
        "Stop",
        "Needs rework"
      ],
      "columnHelp": [
        "The individual involved in this record. Attach them to the correct account and avoid treating a fictional demo identity as a verified person.",
        "The customer's apparent willingness to engage, grounded in their actual response rather than inferred from silence or politeness.",
        "Relevant prior discussion and relationship history needed by the next owner to continue appropriately.",
        "The person or role accountable for the action, risk or deliverable. Name responsibility clearly enough for a handoff."
      ],
      "outputHelp": "The output from “Optimize & hand off”, prepared by SDR + Account owner. It captures the list of warm responders for Stage 8. Prepare a conversation brief with intent, context and the next owner. It becomes a handoff only after explicit human review and approval.",
      "recordsHelp": "The structured items included in Warm responder handoff. Each record captures Responder, Intent, Conversation context, Next owner. These records are passed with the approved artifact to the next owner.",
      "execution": {
        "id": "S07-P07",
        "actions": [
          "Filter categorized responses to genuine positive responders and read the full context before routing.",
          "Create a brief with contact, thread reference, stated interest, suggested meeting goal and assigned owner.",
          "For non-responders inspect relevance and cadence; propose a revised message for review instead of extending touches indefinitely.",
          "Pass positive responders to Stage 8; preserve opt-out/nurture states and record what the next owner should confirm."
        ],
        "completion": "No opt-out, rejection or silence is turned into a positive lead. Handoff includes the actual thread, not only a sentiment label.",
        "inputs": [
          {
            "id": "entry",
            "kind": "entry",
            "stage": 6,
            "step": 7,
            "title": "the stakeholder map for Stage 7",
            "fields": [
              "Approved entry strategy",
              "Secondary coverage"
            ],
            "columns": [
              "Person",
              "Priority",
              "Value angle",
              "Allowed demo channel"
            ],
            "purpose": "Carries the accepted lifecycle context, selected records and caveats into this workflow."
          },
          {
            "id": "step-1",
            "kind": "local",
            "stage": 7,
            "step": 1,
            "title": "an outreach plan",
            "fields": [
              "Contact-specific hook",
              "Call to action",
              "Maximum touches",
              "Cadence span (days)",
              "Timing & volume rules"
            ],
            "columns": [
              "Touch",
              "Day",
              "Channel",
              "Purpose"
            ],
            "purpose": "Reference the original Outreach cadence timeline so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-3",
            "kind": "local",
            "stage": 7,
            "step": 3,
            "title": "draft messages",
            "fields": [
              "Subject",
              "First-touch message",
              "Follow-up message",
              "Opt-out instructions"
            ],
            "columns": [
              "Touch",
              "Channel",
              "CTA",
              "Claim source"
            ],
            "purpose": "Reference the original Outreach message writing desk so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-5",
            "kind": "local",
            "stage": 7,
            "step": 5,
            "title": "a send log",
            "fields": [
              "Recipient timezone",
              "Scheduled local time",
              "Daily volume cap",
              "Suppression state",
              "Scheduling notes"
            ],
            "columns": [
              "Recipient",
              "Message",
              "Channel",
              "Send status"
            ],
            "purpose": "Reference the original Simulated send schedule so its constraints, evidence and decisions are not lost in later summaries."
          },
          {
            "id": "step-6",
            "kind": "local",
            "stage": 7,
            "step": 6,
            "title": "categorized responses",
            "fields": [
              "Reply classification",
              "Reply text",
              "Interpretation rationale"
            ],
            "columns": [
              "Contact",
              "Event",
              "Sequence action"
            ],
            "purpose": "Immediate input: use this output to begin the current activity."
          }
        ],
        "supplies": "Authorized work mailbox or sequencer; current channel permissions and suppression state; sender identity and recipient timezone.",
        "tools": [
          "crm",
          "docs",
          "mail"
        ],
        "future": "Add responder routing queues and approved optimization experiments, with explicit acceptance by the meeting owner."
      },
      "input": "categorized responses"
    }
  ],
  "sections": {
    "1": "| Role | Who they are | What they own |\n|------|--------------|---------------|\n| **SDR / salesperson** | The outreacher | Writes, sends, follows up, handles replies |\n| **Account owner** | Owns the angle | Approves the messaging angle and offer |\n| **Marketing/copy** (optional) | Wordsmith | Sharpens the message and brand voice |\n| **Compliance/manager** | The guardrail | Approves templates, enforces rules |",
    "2": "**What starts the work:** the stakeholder map + buying context from Contact Discovery (Stage 6).\n\n**What humans gather first:**\n- Who to contact and the pain/value angle for each.\n- Which channels to use (email, LinkedIn, phone) and the brand voice.\n- How many touches over how many days (the cadence).\n- Any assets (a case study, a calendar link) and the main call-to-action (usually \"book a meeting\").\n- Compliance rules (opt-out, no spam, respect quiet hours).",
    "4": "```\nSDR+Owner --(outreach plan)--> SDR --(personalization notes)-->\nSDR/Copy --(draft messages)--> Compliance --(approved messages)-->\nSDR --(send log)--> SDR --(categorized responses)-->\nSDR+Owner --(warm responders)--> STAGE 8\n```\n\n- **Into this stage:** stakeholder map + buying context (from Contact Discovery).\n- **Out of this stage:** positive responders ready to engage, delivered to **Customer Engagement**.",
    "5": "1. **The hook** that makes this specific person care.\n2. **Relevant vs. creepy** personalization.\n3. **Tone, length, directness** of the message.\n4. **Send timing.**\n5. **Reading reply intent** (soft yes vs. polite brush-off).\n6. **When to tweak messaging vs. move on.**",
    "6": "| Tools | Artifacts produced |\n|-------|--------------------|\n| CRM / sequencer, stakeholder map | Outreach plan |\n| LinkedIn, news | Personalization notes |\n| Email/LinkedIn, templates | Draft messages |\n| Spam checker, compliance review | Approved messages |\n| Email/LinkedIn/phone, sequencer | Send log |\n| Inbox, CRM | Categorized responses + warm responders |",
    "7": "**Template approval** - stops false claims and spammy copy going out.\n- **Opt-out respect** - honoring unsubscribes is mandatory and reputation-critical.\n- **Auto-stop on reply** - avoids the embarrassing \"ignoring your reply\" follow-up.\n- **Common failure modes:** generic blasts, over-personalized/creepy notes, missing opt-outs, hammering people too frequently, misreading a polite no as a yes.",
    "8": "| Human activity | Could become agent |\n|----------------|--------------------|\n| Planning outreach | Intake agent |\n| Personalization research | Research agents |\n| Writing sequences | Copy agent |\n| Compliance review | Compliance agent |\n| Scheduling & sending | Scheduler agent |\n| Monitoring replies | Monitor agent |\n| Optimizing & routing | Optimizer/reporting agent |\n\n> The SDR's \"plan -> personalize -> write -> send -> watch -> adjust\" loop is an event-driven outreach pipeline with a template-approval gate."
  },
  "branches": [
    {
      "fromStep": 4,
      "to": "S3",
      "condition": "Quality or compliance fails: rewrite"
    },
    {
      "fromStep": 6,
      "to": "STOP",
      "condition": "Reply / opt-out: stop sequence"
    },
    {
      "fromStep": 7,
      "to": "S3",
      "condition": "No response: revise compliant messaging"
    },
    {
      "fromStep": 7,
      "to": "HOLD",
      "condition": "Not now: nurture; only interested responders advance"
    }
  ]
};
