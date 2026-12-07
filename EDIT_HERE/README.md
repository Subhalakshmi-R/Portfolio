# Edit Here

Use this folder for routine portfolio content and media updates.

## Main content file

Edit `portfolio-data.js` to update experience, education, projects, leadership, skills, certifications, awards, personal content, links, recruiter positioning, and Tyla's approved evidence.

### Recruiter-facing profile

Keep the hero specific and evidence-led:

- target role or professional identity;
- years and type of experience;
- core tools;
- the business value you create;
- facts that are already supported elsewhere in the portfolio.

`assistant.recruiterSummary`, `assistant.proofPoints`, and `assistant.roleFit` power recruiter questions in Tyla. Do not add claims that cannot be supported by experience, education, projects, certifications, or awards.

### Full-time experience

Keep `startDate` and `endDate` in `YYYY-MM` format. For a current role, leave `endDate` empty. Set `countForExperience: true` when the role should contribute to the experience total.

```js
{
  logo: "EDIT_HERE/media/logos/company.png",
  alt: "Company logo",
  company: "Company",
  meta: "Role · Jan 2027 - Present · City, State",
  startDate: "2027-01",
  endDate: "",
  countForExperience: true,
  points: [
    { title: "Ownership or result:", body: "Evidence-based, outcome-focused description." }
  ]
}
```

Lead each point with ownership, analytical value, delivery impact, or team enablement. Avoid personality-only statements when a concrete example is available.

### Additional experience

Add compact roles under `experience.partTime`:

```js
{
  logo: "EDIT_HERE/media/logos/company.png",
  alt: "Company logo",
  title: "Role title",
  org: "Organization",
  desc: "One concise description of the work or training."
}
```

### Skills

Add a group or tool inside the `skills` array. Skill icons belong in `media/icons/skills/`.

```js
{
  title: "New Skill Area",
  items: [
    { icon: "python.svg", label: "Python" }
  ]
}
```

A listed skill is not automatically treated as demonstrated experience. Add an evidence-based entry under `assistant.skillContext` only when a role or project supports it.

### Projects

Place the projects most relevant to recruiters first. Each project should include a one-sentence summary, tools, and evidence-based highlights. The assistant and project archive use these fields directly.

```js
{
  slug: "new-project",
  name: "New Project",
  category: "Data Analytics",
  thumb: "EDIT_HERE/media/projects/thumbs/new-project.jpg",
  summary: "What was built, why it mattered, and the analytical or technical approach.",
  tools: ["Python", "Power BI"],
  highlights: [
    "Evidence or deliverable one.",
    "Decision, result, limitation, or measurable outcome."
  ],
  stats: [{ value: "25%", label: "Improvement" }],
  sections: [
    { title: "Approach", body: "How the project was completed.", points: ["Step one"] }
  ],
  gallery: [
    { src: "EDIT_HERE/media/projects/new-project/result.png", alt: "Project result", caption: "Final output" }
  ],
  links: [
    { label: "Live Demo", url: "https://example.com" }
  ]
}
```

Existing hand-crafted case studies point to files under `case-studies/`. New projects can omit `page` and use the reusable `project.html` template.

### Leadership, certifications, awards, and personal content

Add entries to their existing arrays. Keep descriptions concise, factual, and focused on contribution or recognition. Display limits and responsive behavior are handled automatically.

## Resume

`resume.pdf` is currently a placeholder text file. Keep this setting until a real PDF replaces it:

```js
resumeReady: false
```

After adding the real resume, set `resumeReady: true`. This prevents recruiters and Tyla from receiving a broken resume link.

## Tyla and approved knowledge

Tyla's source content comes from `portfolio-data.js` and `rag/faq.md`. After changing either file, run from the portfolio root:

```bash
node tools/export-rag-content.cjs
```

This refreshes:

- `rag/portfolio-knowledge.json`
- `rag/tone.md`
- `rag/knowledge-manifest.json`

Use `assistant.skillContext` for short, supported examples of how a specific tool was applied. Use `assistant.roleFit` for concise role-alignment summaries. Tyla is instructed to say when information is missing rather than infer it.

See `../AI_SETUP.md` for the Gemini and Vercel setup.
