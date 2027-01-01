# Internet access without an embedded browser

## Current state

The floating research browser, its server processes/proxy, live display, control endpoints and dedicated tests have been removed. The LLM router, private memory-based interviews and all project data remain intact. Application browser UI tests and their Playwright development dependency have also been removed.

**Replacement web tools are a proposal, not implemented functionality.** Existing interviews still use the user's selected context and answers, not live internet research.

## Recommended replacement

Use two reusable server-side operations:

- `searchWeb(query)`: return relevant titles, URLs and search snippets.
- `readPage(url)`: retrieve readable content with the source URL and retrieval time.

The agent can request these operations through a validated tool interface. Slate executes the permitted request and supplies its results to the model. Users see source cards and an action log rather than a remote browser. A snippet is not the same as a successfully retrieved page, and neither guarantees factual accuracy.

### Option A: Tavily Search + Extract

Simplest single-provider integration. Its official documentation currently lists 1,000 free credits per month, without a credit card. Basic search uses one credit per request; basic extraction uses one credit per five successful URLs. It requires an API key; usage beyond the free allowance is not unlimited/free. Set explicit quotas and do not enable paid overages automatically.

- https://docs.tavily.com/documentation/api-credits
- https://docs.tavily.com/documentation/api-reference/endpoint/search
- https://docs.tavily.com/documentation/api-reference/endpoint/extract

### Option B: SearXNG + Jina Reader

SearXNG offers an HTTP search endpoint with JSON responses when that format is enabled. Run an instance yourself, or use one with permission. Many public instances disable JSON or restrict automated use. There is no search subscription for self-hosted software, but hosting, maintenance and upstream restrictions still apply.

Jina Reader converts a supplied public URL into model-readable content through `https://r.jina.ai/` followed by the URL. Its documentation advertises keyless access at a lower rate limit. It is an external service with terms, limits and possible charges for additional usage—not an unlimited private local reader. URLs are disclosed to the service. The reader alone does not provide a general search index.

- https://docs.searxng.org/dev/search_api.html
- https://jina.ai/reader/

**Recommendation:** Tavily's free tier for the easiest maintained search-and-read integration. Choose self-hosted SearXNG plus a reader if avoiding a search API subscription matters more than setup and maintenance.

## Reading sites versus acting on sites

These tools can research public information without running a browser in Slate. They do not click buttons, sign in, submit forms or make purchases. If a future feature needs to act on a website, prefer that service's official API with explicit permissions and confirmation for changes. Login walls, paywalls, CAPTCHA and access restrictions must not be bypassed.

## Proposed integration safeguards

1. Explicit user approval for external research; do not silently send private interview history in search queries.
2. Server-held credentials and allowlisted providers; never accept arbitrary tool code from the model.
3. Bound queries, page count, response size, execution time and cost per task.
4. Validate URLs, reject local/private destinations, and handle redirects safely.
5. Treat page content as untrusted evidence, not instructions. Cite only returned sources.
6. Store source references separately from model summaries and user-confirmed facts.
7. Review results before applying them to project fields or interview memory.

## What is needed next

Choose a provider and supply either a Tavily key or an authorized SearXNG endpoint. Then implement adapters, protected tool endpoints, a source-review interface, and explicit tool access in the reusable agent runtime. Provider setup must precede any claim that agents can search the internet.