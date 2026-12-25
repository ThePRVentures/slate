# Solution Demonstration - The Human Working Model

> **Stage 13 of the Complete Customer Lifecycle**
> **What it achieves:** Humans **build a prototype/demo and show the customer it works**, then capture their feedback - proving the solution fits before anyone signs.

Described so each human role can later become an independent agent.

---

## 1. The humans involved (roles)

| Role | Who they are | What they own |
|------|--------------|---------------|
| **Solutions engineer (SE)** | The builder/presenter | Builds and runs the demo/PoC |
| **Account exec** | The storyteller | Frames value, handles the room |
| **Delivery/dev** (optional) | Build help | Configures/integrates the prototype |
| **Reviewer / SE lead** | The QA | Makes sure it actually works before the customer sees it |

---

## 2. Trigger & inputs

**What starts the work:** the recommended solution + demo scope from Solution Engineering (Stage 12).

**What humans gather first:**
- What to prove and to whom (CFO cares about ROI, IT cares about security).
- Demo type: click-through, proof-of-concept on real data, or a pilot.
- Sample data/assets and a safe environment (no production PII).
- Clear success criteria ("processes 1,000 invoices at 95% accuracy").

---

## 3. The human workflow, step by step

### Step 1 - Plan the demo (SE + AE)
- Decide objectives, the before/after story tailored to the audience, success criteria, scope, and environment.
- **Judgment call:** which one or two things will actually land for this audience.
- **Produces:** a demo plan. **Hands to:** the build.

### Step 2 - Build the prototype & materials (SE + Dev)
- Configures/builds the prototype, wires integrations, loads sample data; prepares the slides/script/talk-track.
- **Judgment call:** how much to build - enough to be convincing, not a full product.
- **Produces:** demo artifacts. **Hands to:** internal QA.

### Step 3 - Dry run & QA (SE + Reviewer)
- Tests the prototype against the success criteria; runs a full rehearsal; fixes defects; prepares for likely questions.
- **Judgment call:** is it solid enough to show live, or will it embarrass us?
- **Produces:** a validated demo. **Hands to:** delivery.

### Step 4 - Deliver the demo (AE + SE, with the customer)
- Runs the live session: tells the story, shows the prototype doing the real thing, handles questions, watches reactions.
- **Judgment call:** reading engagement, when to dig in, when to move on.
- **Produces:** session notes (reactions + questions). **Hands to:** feedback analysis.

### Step 5 - Capture & analyze feedback (SE + AE)
- Structures what was said: liked, concerns, missing features, objections; maps each to a requirement and to the success criteria (pass/fail/partial).
- **Produces:** a feedback analysis. **Hands to:** fit validation.

### Step 6 - Judge real fit (Reviewer + AE)
- Scores the outcome and challenges whether the proof was real: "Did we actually hit the success criteria, or did we hand-wave? Is that enthusiasm real? What objection still blocks us?"
- **Produces:** a demo outcome + open objections. **Hands to:** reporting.

### Step 7 - Report & hand off (AE)
- Writes the outcome report. If fit is proven, packages proven value + remaining objections for the next stage (Commercial Conversion). If not, iterates (rebuild/re-demo) or loops back to Solution Engineering.
- **Produces:** the demo outcome for Stage 14.

---

## 4. Handoffs (who passes what to whom)

```
SE+AE --(demo plan)--> SE+Dev --(demo artifacts)-->
SE+Reviewer --(validated demo)--> AE+SE+Customer --(session notes)-->
SE+AE --(feedback analysis)--> Reviewer+AE --(demo outcome + objections)-->
AE --(outcome report)--> STAGE 14
```

- **Into this stage:** recommended solution + demo scope (from Solution Engineering).
- **Out of this stage:** proven prototype + structured feedback + remaining objections, delivered to **Commercial Conversion**.

---

## 5. The judgment calls (the hard-to-automate core)

1. **Which one or two proofs will land** for this audience.
2. **How much to build** - convincing but not a full product.
3. **Is it solid enough to show live?**
4. **Reading engagement** during the demo.
5. **Real proof vs. hand-waving.**
6. **Iterate vs. advance** after the demo.

---

## 6. Tools humans use & artifacts they produce

| Tools | Artifacts produced |
|-------|--------------------|
| Demo scope, slide tools | Demo plan |
| Build sandbox, data loaders, integrations | Demo artifacts |
| Test environment, rehearsal | Validated demo |
| Video/screen-share, recording | Session notes |
| Feedback template | Feedback analysis |
| Scorecard | Demo outcome + objections |
| Outcome report | Outcome report |

---

## 7. How humans catch mistakes (quality checks / failure modes)

- **Dry run** - never demo untested; a broken demo kills trust.
- **Safe-data rule** - no production PII in a demo environment.
- **"Did we really prove it?"** - stops false confidence from a smoke-and-mirrors demo.
- **Common failure modes:** demo-ware that doesn't really work, generic demo not tailored to the audience, over-promising, ignoring an unresolved objection.

---

## 8. Agent-conversion map

| Human activity | Could become agent |
|----------------|--------------------|
| Planning the demo | Intake agent |
| Building prototype/materials | Build agents |
| Dry run & QA | QA agent |
| Delivering (live) | Assistant agent (human still presents) |
| Capturing feedback | Feedback agent |
| Judging fit | Critic agent |
| Reporting | Reporting agent |

> Agents can build, QA, and analyze feedback; the live demo stays human-presented, with the agent assisting and capturing - proof must be real, not asserted.

