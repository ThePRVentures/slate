# Solution Engineering - The Human Working Model

> **Stage 12 of the Complete Customer Lifecycle**
> **What it achieves:** Humans **design how we'd actually solve the customer's confirmed problem** - exploring options, drafting an architecture, estimating effort/cost, and recommending the best approach.

Described so each human role can later become an independent agent.

---

## 1. The humans involved (roles)

| Role | Who they are | What they own |
|------|--------------|---------------|
| **Solutions engineer / architect** | The designer | Designs options and architecture |
| **Account exec** | The deal context | Keeps the solution tied to value and budget |
| **Delivery/tech lead** | The estimator | Effort, cost, risk, feasibility |
| **Reviewer / senior architect** | The checker | Validates feasibility and estimates |

---

## 2. Trigger & inputs

**What starts the work:** the qualified deal - scope, requirements, success criteria - from Opportunity Qualification (Stage 11).

**What humans gather first:**
- The requirements, constraints, and success criteria.
- Our building blocks (products, modules, integrations).
- The customer's tech environment and non-functionals (security, performance, compliance).
- Budget and delivery constraints.

---

## 3. The human workflow, step by step

### Step 1 - Assemble the brief (SE + AE)
- Pull together requirements, constraints, success criteria, and what we have to build with.
- **Produces:** a solution brief. **Hands to:** option generation.

### Step 2 - Generate options (SE / architect)
- Sketches several ways to solve it: configure-only, custom build, integrate/partner, phased rollout.
- **Judgment call:** which approaches are even viable here.
- **Produces:** candidate options. **Hands to:** architecture.

### Step 3 - Design the architecture (Architect)
- For each option, drafts the components, data flows, integrations; checks it meets the non-functionals; notes assumptions and dependencies.
- **Produces:** architectures per option. **Hands to:** estimation.

### Step 4 - Estimate effort, cost & risk (Delivery lead)
- Estimates build effort, timeline, cost, and technical risks for each; checks against budget/timeline.
- Labels every estimate's assumptions.
- **Judgment call:** realistic effort vs. optimistic effort.
- **Produces:** estimated options. **Hands to:** recommendation.

### Step 5 - Score & recommend (SE + AE)
- Rates options on requirement coverage, non-functional fit, cost, time-to-value, risk, and differentiation; recommends one (with a runner-up).
- **Judgment call:** the trade-off the customer will actually prefer.
- **Produces:** a recommendation. **Hands to:** the reviewer.

### Step 6 - Technical review (Senior architect)
- Red-teams the recommended design: "Is this really feasible? Any hidden dependency? Security gap? Are these estimates fantasy?" May build a small spike/prototype to de-risk.
- **Produces:** a validated solution + technical risks. **Hands to:** packaging.

### Step 7 - Package the design & hand off (SE)
- Writes the solution design doc: options, recommendation, architecture, effort/cost, risks.
- Decides what to prototype/demo and packages for the next stage (Solution Demonstration).
- **Produces:** the solution design doc for Stage 13.

---

## 4. Handoffs (who passes what to whom)

```
SE+AE --(solution brief)--> SE --(candidate options)-->
Architect --(architectures)--> Delivery lead --(estimated options)-->
SE+AE --(recommendation)--> Senior architect --(validated solution + risks)-->
SE --(solution design doc)--> STAGE 13
```

- **Into this stage:** qualified deal (scope + requirements + success criteria).
- **Out of this stage:** a validated, costed solution design with a recommendation, delivered to **Solution Demonstration**.

---

## 5. The judgment calls (the hard-to-automate core)

1. **Which approaches are viable** for this customer.
2. **Does the design meet the non-functionals** (security/perf/compliance).
3. **Realistic vs. optimistic effort.**
4. **The trade-off the customer will actually prefer.**
5. **Hidden dependencies and feasibility risks.**
6. **What's worth prototyping** to de-risk.

---

## 6. Tools humans use & artifacts they produce

| Tools | Artifacts produced |
|-------|--------------------|
| Requirements, capability catalog | Solution brief |
| Whiteboard / design docs | Candidate options |
| Architecture/diagram tools | Architectures per option |
| Estimation models/spreadsheets | Estimated options |
| Scoring spreadsheet | Recommendation |
| Prototype/spike sandbox | Validated solution + risks |
| Design doc | Solution design doc |

---

## 7. How humans catch mistakes (quality checks / failure modes)

- **Senior architect review** - catches infeasible designs and fantasy estimates.
- **Non-functional check** - security/compliance gaps found before the customer finds them.
- **Spike to de-risk** - prove the hard part works before committing.
- **Common failure modes:** one option considered (anchoring), under-estimating effort, ignoring constraints, over-engineering, missing security/compliance needs.

---

## 8. Agent-conversion map

| Human activity | Could become agent |
|----------------|--------------------|
| Assembling the brief | Intake agent |
| Generating options | Design agents |
| Designing architecture | Architecture agent |
| Estimating | Estimation agent |
| Scoring/recommending | Scoring agent |
| Technical review / spikes | Critic/architect-review agent |
| Packaging | Reporting agent |

> The architect's "diverge into options, then converge on one, then have a senior review it" is a divergent-then-convergent agent pipeline with an expert critic.

