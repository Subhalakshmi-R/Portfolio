# Tyla AI Setup

Tyla now has two answer paths:

1. **AI answer path:** a Vercel serverless function retrieves the most relevant portfolio chunks and sends only those chunks to Gemini.
2. **Local fallback:** if the function, API key, model, or quota is unavailable, Tyla immediately answers with the evidence-based rules already included in the site.

No API key is stored in browser JavaScript.

## Model choice

The default model is `gemini-3.6-flash`, with `gemini-3.5-flash-lite` configured as a low-latency fallback for selected API/model availability errors. As of August 7, 2026, Google lists both models with a 1,048,576-token input limit and a 65,536-token output limit, and lists their standard input and output usage as free of charge on the free tier. Free tier does not mean unlimited: active request and token quotas vary by model, project, and account tier.

Tyla intentionally caps generation at 900 output tokens and uses minimal thinking because portfolio answers should stay concise. The large model context limit is not used as an excuse to send the entire portfolio: retrieved context is capped at six documents and 18,000 characters, which keeps answers focused and reduces token usage. Recheck the current model, pricing, and rate-limit pages before deployment because availability and quotas can change.

You can change either model through environment variables without editing the code:

```text
GEMINI_MODEL=gemini-3.6-flash
GEMINI_FALLBACK_MODEL=gemini-3.5-flash-lite
```

## Enable the AI path on Vercel

1. Create a Gemini API key in Google AI Studio: `https://aistudio.google.com/apikey`
2. Open the portfolio project in Vercel.
3. Go to **Settings → Environment Variables**.
4. Add:

```text
GEMINI_API_KEY=your_api_key_here
```

5. Redeploy the site.

Vercel serves `api/tyla.mjs` at `/api/tyla` automatically. `vercel.json` bundles `EDIT_HERE/rag/portfolio-knowledge.json` with the function. No npm package installation is required.

## Free-tier data note

Google currently marks Gemini Developer API free-tier usage as eligible to be used to improve its products. This implementation therefore sends only public portfolio content and never sends the API key, hidden files, or the complete site source. Review Google's current terms before deployment and use an appropriate paid tier when your data policy requires stronger data-use restrictions.

## How retrieval works

`node tools/export-rag-content.cjs` converts the approved content in `EDIT_HERE/portfolio-data.js` into focused documents such as:

- recruiter overview
- one document per role
- one document per project
- one document per education entry
- skill groups, certifications, awards, and leadership entries
- one focused document per approved FAQ question

For each question, the function:

1. combines the question with a small amount of recent chat context;
2. scores the portfolio documents using title matches, terms, role intent, current page, and section relevance;
3. keeps at most six high-ranking chunks;
4. narrows a simple “this project” question to the case study currently on screen;
5. sends only those chunks to Gemini;
6. accepts structured JSON containing an answer and approved source IDs;
7. maps source IDs back to trusted portfolio links on the server.

The entire knowledge file is never placed in a model prompt.

## Accuracy boundaries

Tyla is instructed to:

- answer only from retrieved portfolio evidence;
- distinguish a demonstrated skill from a skill that is merely listed;
- say when a detail is not published instead of guessing;
- avoid assumptions about sponsorship, work authorization, compensation, availability, and unpublished experience;
- keep answers to two to four sentences and return no more than three links.

The browser also has an improved local fallback with the same evidence-first behavior.

## Refresh content

After changing `EDIT_HERE/portfolio-data.js` or `EDIT_HERE/rag/faq.md`, run:

```bash
node tools/export-rag-content.cjs
```

Then commit and redeploy the regenerated files in `EDIT_HERE/rag/`.

## Test without an API key

Run the included offline test from the portfolio root:

```bash
node tools/test-tyla-function.mjs
```

The test mocks the Gemini response and verifies missing-key fallback behavior, business-systems project retrieval, Power BI evidence retrieval, current-case-study narrowing, trusted source filtering, structured output settings, and fallback-model routing. It does not make a network request or consume API quota.

## Resume reminder

The included `EDIT_HERE/resume.pdf` is still a text placeholder, not a real PDF. The portfolio therefore has:

```js
resumeReady: false
```

After replacing the file with the real resume, set `resumeReady: true` in `EDIT_HERE/portfolio-data.js`. Tyla will then expose the resume link.

## Local behavior

Opening the static files locally will not provide the Vercel function. Tyla will automatically use the local fallback. To test the AI endpoint locally, use `vercel dev` with `GEMINI_API_KEY` available in the local environment.
