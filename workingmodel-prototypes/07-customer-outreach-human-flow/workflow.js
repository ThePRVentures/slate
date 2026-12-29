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
