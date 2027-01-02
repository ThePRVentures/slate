# Human-tool ReAct agents

## Master loop and interview instance

The master engine in `E:\businesscopilit\slate\server\react-agent.js` runs a bounded chat loop: assess context, read application records automatically, then reply, draft or request a human action. A turn allows at most five model decisions and four additional application reads. There are no background iterations while waiting for the human. `E:\businesscopilit\slate\server\agent.js` persists sessions, interrupts, observations and activity. The Brief interview is the first registered specialization. This is not a Claude Code integration or autonomous browser/shell agent.

The read-only **read_project** tool accesses allowlisted business sections of the current authorized project, with 4,500-character pages. It cannot access credentials, account records, other projects or private interviews. Authorization is checked before each read and after generation. Project details and the current bounded brief context (including unsaved edits) are supplied automatically; no permission checkbox or context picker is required. Starting/sending a message sends relevant context to the configured external AI providers, including fallback providers. The chat omits the introductory context notice, status strip and standalone context/memory display; this does not change processing or persistence. Recovery and deletion controls remain under **Conversation actions**.

**Activity** shows real application reads, expandable tool inputs and returned data, progress and model-authored decision summaries. Optional validated assumptions are explicitly labeled unconfirmed; unresolved questions remain visible. Pending-turn activity is polled while the request is running and persisted for reopening. The trace includes saved snapshots of project context and paginated tool results in private turn records. It is not private chain-of-thought, and model output is not token-streamed. Earlier turns without detailed trace data remain readable.

## Resizable assistant panel

### Plain-language questions and replies

Ordinary questions show the actual question and an immediately visible answer box with **Send answer** and **Help me answer**. Technical task titles and expected-output checklists are hidden for questions. Help sends a recorded request to simplify the question, retaining any partial answer in that request; it does not pretend the task succeeded. Research steps say what to open and paste, using **What did you find?**, **Website link**, and **Date you checked it**. The general message box stays disabled during pending tasks and generation. Suggestions use **Use this answer**, followed by the page’s **Save draft**. Older saved model text is not rewritten; new prompts instruct the model to use everyday language.

Assist opens a non-modal right-side panel, not a dialog. The desktop workspace reserves space so you can continue working beside it. Drag the left divider, or focus it and use Left/Right (32 pixels), Home or End to resize. Desktop width is stored locally, bounded to 360–820 pixels and available viewport space. On narrow screens it becomes an overlay, full-width on phones, without a modal backdrop or focus trap. Close/Escape returns focus to the opener. The transcript scrolls separately from the message composer.

The active human request is a highlighted **Your action** card with instructions, expected output and safe external links. Choose **I have a result**, **I’m blocked** or **Skip task**, then submit the result/reason to resume the loop. You can instead ask for help in normal chat. A partly filled result disables the chat composer to avoid accidentally discarding it; **Cancel result** restores chat. Earlier requests remain collapsed in the transcript. Close, field switching, step navigation and route changes protect unsent assistant input independently of canvas edits.

Human tools: **ask_user**, **search_web**, **inspect_page**, **read_document**, **confirm_fact**. Every tool is performed by the user. Search/reference buttons only open an external tab; Slate never retrieves its content. A pending task includes instructions and expected output. Submit a completed result, or report not found, inaccessible or skipped with a reason. Completed web research requires a source URL and observed date; document results require a title. All structured results are labeled `user_supplied_unverified`.

The conversation shows requested tools and returned observations. Only one human task is active. The message composer always accepts clarification, a change of direction, or an explanation of failure; a separate source/outcome form is optional. Plain chat messages are not structured verified evidence. Pending tasks survive reopening/restarting; submitted observations survive provider failure and use the existing idempotent retry flow. Unsent text warns before closing. A draft still requires explicit Apply and Save. Only the existing Step 1 Assist entry points are connected; other discovery tools have not been extended.

## Use in Step 1

All 11 sections have dedicated profiles in `E:\businesscopilit\slate\shared\brief-profiles.js`: a distinct opening question, focus, analysis guidance and draft format. Offering focuses on deliverables/workflows; Buyer on buying roles and actual examples; Goal on decisions/success criteria; Geography on coverage; Deal size on currency/value/period; Exclusions on no-go rules; Constraints on delivery limits; Sources on claim/reference mapping; Lead on confirmed agreement; Review date on the actual date; Caveats on unresolved assumptions and checks. The server selects the profile by the validated field, and the panel shows that section's opening guidance. Model questions adapt to existing context rather than following a fixed questionnaire. Profile instructions guide the model but cannot guarantee relevance or accuracy.

The shared ReAct engine and tools remain in use. Sessions, history and memory remain scoped to project + user + purpose + field; existing conversations resume without migration or deletion. Shared brief/project context can inform a section, but another section's private interview is not supplied.

Open a project → Market Discovery → Kickoff & briefing. Each of the 11 Brief canvas fields has **Assist** in View and Edit modes.

1. Open Assist to load your existing interview (no external request yet).
2. Type in **Message** and press Enter or **Send**. Shift+Enter inserts a newline. Alternatively choose **Help me get started**.
3. The agent reads application context without approval, shows its activity, and replies. Answer normally; use the optional sourced-result form when helpful. **Stop** cancels a running request.
4. Review and optionally edit the suggested field value. For refinement, send further instructions through the answer box.
5. **Apply to this field** updates only the local canvas draft. **Save draft** persists that shared field. AI never marks a step complete.

Sent interview answers are saved immediately, separately from the canvas. Close and reopen Assist to resume. Unsent answers/edited suggestions are not saved automatically; closing prompts before discarding them. Use **Retry last turn** after a failed generation; it reuses the request ID rather than duplicating the answer. Cancellation may race with a completed server write; **Reload interview** checks the saved outcome.

## Memory and privacy

- SQLite stores sessions, turns, model summaries, suggestions and application records. Unlike the stateless text-processing endpoint, this feature intentionally retains interview content.
- Access is scoped to project + authenticated user + agent purpose + field. Other users (including the application admin) cannot read another user's interview through these endpoints. Operators with database access can read the database.
- Other brief fields provide automatic context; other private interviews are not included. Saved canvas answers remain shared with active project members.
- The provider router receives current context, an AI working summary, bounded recent history, application tool results and the current answer. Fallback uses the same prompt with the next enabled provider.
- Context is limited to 9,000 serialized characters (the UI budgets 8,000 and marks excerpts), answers to 2,000, memory to 3,000, suggestions to 4,000 and sessions to 100 turns. Tool results are paginated; history, memory and older results may be omitted to fit the 19,500-character prompt budget. Full transcript history remains stored. Model summaries can be incomplete or wrong.
- Each new turn automatically updates brief context without discarding conversation memory. **Reset context**, under **Conversation actions**, explicitly clears the summary and draft and marks old turns historical; they are no longer sent. Neither operation deletes copies already sent to providers.
- **Start new interview** confirms deletion of the current field's memory, then returns to the start screen. **Delete interview memory** confirms deletion and closes. Deleting the project cascades to its interviews and application records. Database backups and external-provider retention are separate.

## Reusable engine

`E:\businesscopilit\slate\server\agent.js` exports `createAgentService({ db, llm, definitions })`. A definition provides `id`, allowed `fields`, allowed `tools`, `instructions(field)` and `validDraft(field, value)`. The initial registry contains only `brief-field`, defined in `E:\businesscopilit\slate\shared\brief-agent.js`. Other field-oriented workflows can register definitions without duplicating ownership, persistence, version checks, retry handling or provider routing. The browser cannot register arbitrary system prompts. The master owns the response/tool protocol; the definition owns domain instructions and output validation.

Endpoints under `/api/projects/:projectId/agents`:

- `GET ?purpose=brief-field&field=offering`: find this user's interview.
- `POST {purpose,field,context}`: create or resume, without calling an LLM.
- `GET /:id`: reload this user's interview.
- `POST /:id/turn {version,requestId,action,input,context?}`: ask, answer, or draft. `context` updates the current brief snapshot for a new turn, not an idempotent retry. To return a structured tool result use `action: "observe"` and `observation: {taskId,outcome,text,sourceUrl,sourceTitle,observedDate}`. Result text is limited to 3,000 characters; failed outcomes require a reason. Only the current pending task accepts a structured result, but normal chat can always clarify it. Turns persist observations and activity via additive schema migrations (versions 4 and 5).
- `PATCH /:id/context {version,context}`: refresh selected context and invalidate working memory.
- `POST /:id/apply {version,turnId,value}`: validate a current suggestion and record proposed application; it does not write discovery data.
- `DELETE /:id {version}`: remove this user's field interview.

All mutations require CSRF. Temporary-password and disabled accounts are blocked. The runtime rechecks authorization after generation, rejects concurrent/stale turns and validates strict JSON outputs. AI limits allow 60 requests per user/email and 240 per IP per 15 minutes, shared with text processing and provider tests. Login/password limits are unchanged. A local chat-limit rejection happens before a provider call; typed input remains in the panel and is not yet a saved turn. Provider fallback handles upstream HTTP 429, transport and provider errors. Invalid supported task display fields can trigger one bounded format-correction call; arbitrary malformed JSON still requires retry. There is no unbounded autonomous loop.

The UI checks saved discovery version before applying. If another user saved discovery meanwhile, reconcile your workspace first. Normal discovery optimistic version checks still prevent a later stale Save from overwriting their work. Applying is recorded as a proposal application, not evidence that the shared field has subsequently been saved.

Sources, factual claims, reviewer identity, agreement and dates must come from the user/context. Date outputs are validated as ISO calendar dates. There is no web browsing or independent factual verification; prompt instructions cannot guarantee factual correctness. Always review generated suggestions.

## Validation

Question tasks tolerate absent title/expected text and absent or null search/link fields. Supported tasks with malformed display fields receive at most one automatic format-correction call within the five-decision limit, using the original saved answer. The correction is shown in activity and may use additional provider quota. Unsupported tools and unsafe/invented links remain rejected. If correction fails, **Try again** reuses the saved turn; it does not insert the answer twice.

Follow-up questions with an omitted or null tool are normalized to `ask_user`. Whole-response JSON Markdown fences are unwrapped before strict validation; arbitrary prose is not accepted. Omitted human-task query/URL fields default to empty strings. Failed turns retain controlled error messages in activity (unknown exceptions receive a generic message), and retry replaces that attempt's trace without duplicating the user message. UI errors appear beside the composer. A synthetic live Groq check using a vague technology-offering answer succeeded; this is not a guarantee of provider availability or reliability.

`npm test` covers memory persistence, ownership, automatic project reads, pagination, read limits, authorization checks, bounded context, conversational task replies, retries, draft-only application and cascade deletion. Browser UI tests have been removed; panel interactions and mobile layout require manual verification. These tests use mocked providers and do not establish live provider reliability.