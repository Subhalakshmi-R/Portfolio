# Subha Portfolio

A static, responsive portfolio with recruiter-focused content, detailed project case studies, and Tyla—an evidence-grounded portfolio assistant with a secure Gemini serverless integration and a local fallback.

## Structure

```text
subha-portfolio/
├── index.html
├── projects.html
├── project.html
├── case-studies/
├── EDIT_HERE/
│   ├── portfolio-data.js
│   ├── resume.pdf
│   ├── media/
│   ├── rag/
│   └── README.md
├── assets/
│   ├── css/
│   └── js/
├── netlify/
│   └── functions/tyla.mjs
├── netlify.toml
├── AI_SETUP.md
└── tools/
    ├── export-rag-content.cjs
    └── test-tyla-function.mjs
```

## Editing rule

For routine content updates, edit `EDIT_HERE/portfolio-data.js`, the approved FAQ in `EDIT_HERE/rag/faq.md`, and media under `EDIT_HERE/media/`. Application behavior lives under `assets/`, `netlify/`, and `tools/`.

`portfolio-data.js` controls the profile, experience, education, projects, leadership, skills, certifications, awards, personal content, contact links, Tyla settings, and display limits.

## Dynamic behavior

- The homepage shows `4+` years (set in `hero.facts`); use `value: "auto"` to calculate it from dated full-time roles marked with `countForExperience: true`.
- The two most recent full-time roles stay expanded; additional roles move behind an expand control.
- Project cards and the archive use the recruiter-oriented summaries, tools, highlights, and outcomes in the content file.
- Certifications, awards, skills, leadership items, and personal items adapt automatically as content grows.
- The resume link remains hidden while `config.resumeReady` is `false`, preventing the placeholder file from being shown to visitors.

## Tyla assistant

Tyla uses `/api/tyla`, backed by `netlify/functions/tyla.mjs`. The API key remains in a server-side environment variable. The function retrieves at most six relevant knowledge chunks, calls Gemini with structured output, and maps source IDs to approved portfolio links. A simple question about the case study currently being viewed is narrowed to that project alone.

When the AI endpoint is unavailable or not configured, Tyla uses a recruiter-aware local fallback rather than showing a broken assistant.

See `AI_SETUP.md` for model choice, Netlify configuration, retrieval behavior, accuracy boundaries, and testing.

## Refresh Tyla's knowledge

After changing portfolio content or the approved FAQ, run:

```bash
node tools/export-rag-content.cjs
```

The generated knowledge, tone, and manifest files are written to `EDIT_HERE/rag/`.

Run the offline function test after changing retrieval or model configuration:

```bash
node tools/test-tyla-function.mjs
```

For field-level examples, open `EDIT_HERE/README.md`.
