import assert from "node:assert/strict";
import { handleTyla as handler } from "../api/tyla.mjs";

function event(question, ip, page = "/index.html", history = []) {
  return {
    httpMethod: "POST",
    headers: { "x-forwarded-for": ip },
    body: JSON.stringify({ question, page, history })
  };
}

function sourceIdsFromPrompt(prompt) {
  return [...prompt.matchAll(/<portfolio_source id="([^"]+)">/g)].map((match) => match[1]);
}

function successfulGeminiResponse(answer, sourceIds) {
  return {
    ok: true,
    status: 200,
    text: async () => JSON.stringify({
      candidates: [{
        content: {
          parts: [{ text: JSON.stringify({ answer, sourceIds }) }]
        }
      }]
    })
  };
}

const originalFetch = globalThis.fetch;
const originalApiKey = process.env.GEMINI_API_KEY;
const originalModel = process.env.GEMINI_MODEL;
const originalFallbackModel = process.env.GEMINI_FALLBACK_MODEL;

try {
  delete process.env.GEMINI_API_KEY;
  let result = await handler(event("Why should a recruiter interview Subha?", "test-no-key"));
  assert.equal(result.statusCode, 503, "A missing server-side API key should return 503 so the browser can use its local fallback.");

  process.env.GEMINI_API_KEY = "test-key";
  process.env.GEMINI_MODEL = "gemini-3.6-flash";
  process.env.GEMINI_FALLBACK_MODEL = "gemini-3.5-flash-lite";

  const requests = [];
  globalThis.fetch = async (url, options) => {
    const request = JSON.parse(options.body);
    const prompt = request.contents[0].parts[0].text;
    const ids = sourceIdsFromPrompt(prompt);
    requests.push({ url, request, ids, prompt });
    return successfulGeminiResponse("Evidence-based test answer.", [...ids.slice(0, 2), "not-approved"]);
  };

  result = await handler(event(
    "Which projects best match a business systems analyst role?",
    "test-business-systems"
  ));
  assert.equal(result.statusCode, 200);
  let body = JSON.parse(result.body);
  assert.equal(body.answer, "Evidence-based test answer.");
  assert.ok(requests[0].ids.length <= 6, "Retrieval should send at most six evidence chunks.");
  assert.ok(requests[0].ids.includes("project-7"), `Expected DragonFound in: ${requests[0].ids.join(", ")}`);
  assert.ok(requests[0].ids.includes("project-1"), `Expected SpendWise in: ${requests[0].ids.join(", ")}`);
  assert.ok(!body.sources.includes("not-approved"), "Untrusted model-provided source IDs must be removed.");
  assert.ok(body.links.every((link) => !String(link.url).startsWith("http")), "Returned links must remain inside the portfolio.");
  assert.equal(requests[0].request.generationConfig.maxOutputTokens, 900);
  assert.equal(requests[0].request.generationConfig.responseFormat.text.mimeType, "APPLICATION_JSON");
  assert.equal(requests[0].request.generationConfig.thinkingConfig.thinkingLevel, "MINIMAL");
  assert.ok(requests[0].request.systemInstruction.parts[0].text.includes("Use only the supplied portfolio excerpts"));

  result = await handler(event("How has Subha used Power BI?", "test-power-bi"));
  assert.equal(result.statusCode, 200);
  assert.ok(requests[1].ids.includes("experience-mondre-energy"), `Expected Mondre experience in: ${requests[1].ids.join(", ")}`);
  assert.ok(requests[1].ids.length <= 6);
  assert.ok(requests[1].prompt.length < 30_000, "The prompt should remain compact rather than sending the entire knowledge base.");

  result = await handler(event(
    "What is this project about?",
    "test-current-page",
    "/case-studies/spendwise.html"
  ));
  assert.equal(result.statusCode, 200);
  assert.ok(requests[2].ids.includes("project-1"), `Expected current-page SpendWise evidence in: ${requests[2].ids.join(", ")}`);
  assert.equal(requests[2].ids.length, 1, "A simple current-project question should send only the current case-study chunk.");

  const fallbackRequests = [];
  let primaryAttempt = true;
  globalThis.fetch = async (url, options) => {
    fallbackRequests.push({ url, request: JSON.parse(options.body) });
    if (primaryAttempt) {
      primaryAttempt = false;
      return { ok: false, status: 404, text: async () => "{\"error\":\"model unavailable\"}" };
    }
    return successfulGeminiResponse("Fallback model answer.", []);
  };

  result = await handler(event("What technology powers Tyla?", "test-model-fallback"));
  body = JSON.parse(result.body);
  assert.equal(result.statusCode, 200);
  assert.equal(body.model, "gemini-3.5-flash-lite");
  assert.equal(body.answer, "Fallback model answer.");
  assert.equal(fallbackRequests.length, 2, "A model-not-found response should trigger exactly one fallback-model request.");
  assert.match(fallbackRequests[0].url, /gemini-3\.6-flash:/);
  assert.match(fallbackRequests[1].url, /gemini-3\.5-flash-lite:/);

  globalThis.fetch = async () => successfulGeminiResponse("Quota test answer.", []);
  const quotaAnswers = [];
  for (let i = 0; i < 24; i += 1) {
    const quotaResult = await handler(event("What tools does Subha use?", "test-quota"));
    assert.equal(quotaResult.statusCode, 200);
    quotaAnswers.push(JSON.parse(quotaResult.body));
  }
  assert.equal(quotaAnswers[0].answer, "Quota test answer.", "Early answers should not carry a quota note.");
  assert.equal(quotaAnswers[0].remaining, 23);
  assert.ok(quotaAnswers[20].answer.startsWith("Quota test answer.\n\n"), "A fun note should be appended when only a few questions remain.");
  assert.match(quotaAnswers[23].answer, /last answer for this minute/);
  assert.equal(quotaAnswers[23].remaining, 0);
  const limitedResult = await handler(event("One more?", "test-quota"));
  assert.equal(limitedResult.statusCode, 429);
  assert.match(JSON.parse(limitedResult.body).answer, /breather/);

  console.log(JSON.stringify({
    status: "all assertions passed",
    businessSystemsChunks: requests[0].ids,
    powerBiChunks: requests[1].ids,
    currentPageChunks: requests[2].ids,
    fallbackModel: body.model
  }, null, 2));
} finally {
  globalThis.fetch = originalFetch;
  if (originalApiKey === undefined) delete process.env.GEMINI_API_KEY;
  else process.env.GEMINI_API_KEY = originalApiKey;
  if (originalModel === undefined) delete process.env.GEMINI_MODEL;
  else process.env.GEMINI_MODEL = originalModel;
  if (originalFallbackModel === undefined) delete process.env.GEMINI_FALLBACK_MODEL;
  else process.env.GEMINI_FALLBACK_MODEL = originalFallbackModel;
}
