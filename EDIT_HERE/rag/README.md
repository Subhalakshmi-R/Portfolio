# Tyla Knowledge Sources

`portfolio-knowledge.json` is generated from the approved content in `EDIT_HERE/portfolio-data.js` plus `faq.md`.

The exporter creates focused documents for recruiter positioning, profile, individual roles, individual projects, education, skill groups, certifications, leadership, awards, personal interests, Tyla identity, technology, and each approved FAQ question.

At request time, `api/tyla.mjs` ranks these documents and sends at most six relevant chunks to Gemini. Simple questions about the case study currently being viewed use only that project chunk. The complete knowledge set is not sent with every question.

`tone.md` is generated from Tyla's tone and evidence rules in `portfolio-data.js`.

`knowledge-manifest.json` records the content version, generation time, document count, and retrieval approach.

After changing `portfolio-data.js` or `faq.md`, run:

```bash
node tools/export-rag-content.cjs
```

After changing retrieval logic, run:

```bash
node tools/test-tyla-function.mjs
```
