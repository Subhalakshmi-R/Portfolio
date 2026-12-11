const fs = require("fs");
const path = require("path");
const portfolio = require(path.join(__dirname, "..", "EDIT_HERE", "portfolio-data.js"));

// Private current role: applied, deployed, and given to Tyla only when privacy.hideCurrentRole is false.
const rootDir = path.join(__dirname, "..");
const privateDir = path.join(rootDir, "EDIT_HERE", "private");
const revealCurrentRole = portfolio.privacy?.hideCurrentRole === false;
if (revealCurrentRole) {
  const rolePath = path.join(privateDir, "current-role.js");
  if (!fs.existsSync(rolePath)) throw new Error("privacy.hideCurrentRole is false but EDIT_HERE/private/current-role.js is missing.");
  require(path.join(rootDir, "assets", "js", "current-role.js")).apply(portfolio, require(rolePath));
}

// Keep the private folder out of deploys and git while hidden; let it through once revealed.
const PRIVATE_IGNORE = "EDIT_HERE/private/";
const PRIVATE_IGNORE_NOTE = "# Private content that is not public yet (managed by tools/export-rag-content.cjs)";
for (const file of [".vercelignore", ".gitignore"]) {
  const target = path.join(rootDir, file);
  const lines = fs.existsSync(target) ? fs.readFileSync(target, "utf8").split(/\r?\n/) : [];
  const kept = lines.filter((line) => line.trim() !== PRIVATE_IGNORE && line.trim() !== PRIVATE_IGNORE_NOTE);
  while (kept.length && kept[kept.length - 1] === "") kept.pop();
  if (!revealCurrentRole) kept.push("", PRIVATE_IGNORE_NOTE, PRIVATE_IGNORE);
  fs.writeFileSync(target, kept.join("\n") + "\n");
}

const documents = [];
const add = (id, title, content, url = "index.html", metadata = {}) => {
  const cleanContent = String(content || "").trim();
  if (!cleanContent) return;
  documents.push({ id, title, content: cleanContent, url, metadata });
};

const assistant = portfolio.assistant || {};
const slugify = (value) => String(value || "")
  .toLowerCase()
  .normalize("NFKD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "")
  .slice(0, 80);
const roleFit = Object.entries(assistant.roleFit || {}).map(([role, fit]) => `${role}: ${fit}`);
add(
  "recruiter-overview",
  "Recruiter overview and role fit",
  [assistant.recruiterSummary, ...(assistant.proofPoints || []), ...roleFit].filter(Boolean).join("\n"),
  "index.html#home",
  { section: "recruiter", priority: "high" }
);

add(
  "profile",
  portfolio.config.name,
  [portfolio.hero.headline, portfolio.hero.summary, portfolio.hero.role, portfolio.hero.note].join("\n"),
  "index.html#home",
  { section: "profile", priority: "high" }
);

// Stable, company-based ids (e.g. experience-mondre-energy) so retrieval boosts don't shift when a new role is added.
(portfolio.experience.fullTime || []).forEach((item, index) => {
  add(
    `experience-${slugify(item.company) || index + 1}`,
    item.company,
    [[item.meta, item.dates, item.location].filter(Boolean).join(" · "), item.summary, ...(item.points || []).map((point) => `${point.title} ${point.body}`)].filter(Boolean).join("\n"),
    "index.html#experience",
    { section: "experience", company: item.company }
  );
});

// The part-time & internship section is hidden on the site (layout.showPartTime: false), so keep it out of Tyla too.
(portfolio.layout?.showPartTime === false ? [] : portfolio.experience.partTime || []).forEach((item, index) => {
  add(
    `part-time-${index + 1}`,
    item.title,
    `${item.org}\n${item.desc}`,
    "index.html#experience",
    { section: "experience", organization: item.org, type: "part-time-or-earlier" }
  );
});

(portfolio.projects || []).forEach((item, index) => {
  const detail = [
    item.name,
    item.category,
    item.summary,
    ...(item.stats || []).map((stat) => `${stat.value} ${stat.label}`),
    ...(item.highlights || []),
    ...(item.tools || []),
    ...(item.sections || []).flatMap((section) => [section.title, section.body, ...(section.points || [])])
  ].filter(Boolean).join("\n");
  const url = item.page || (item.slug ? `project.html?id=${encodeURIComponent(item.slug)}` : "index.html#projects");
  add(`project-${index + 1}`, item.name, detail, url, { section: "projects", category: item.category, slug: item.slug || "" });
});

(portfolio.education || []).forEach((item, index) => {
  add(
    `education-${index + 1}`,
    item.school,
    [item.school, ...(item.lines || []), ...(item.badges || [])].join("\n"),
    "index.html#education",
    { section: "education" }
  );
});

(portfolio.skills || []).forEach((group, index) => {
  const labels = (group.items || []).map((item) => item.label);
  const skillContext = assistant.skillContext || {};
  const evidence = labels.map((label) => skillContext[label]).filter(Boolean);
  add(`skills-${index + 1}`, group.title, [labels.join(", "), ...evidence].join("\n"), "index.html#skills", { section: "skills" });
});

// Tools used on the job that are not separate skill pills.
{
  const listed = new Set((portfolio.skills || []).flatMap((group) => (group.items || []).map((item) => item.label)));
  const extra = Object.entries(assistant.skillContext || {}).filter(([name]) => !listed.has(name));
  if (extra.length) add("skills-on-the-job", "Additional tools used on the job", extra.map(([name, text]) => `${name}: ${text}`).join("\n"), "index.html#experience", { section: "skills" });
}

(portfolio.certifications || []).forEach((item, index) => {
  add(`certification-${index + 1}`, item.name, `${item.desc}\nStatus: ${item.status}`, "index.html#certifications", { section: "certifications" });
});

(portfolio.leadership || []).forEach((item, index) => {
  add(`leadership-${index + 1}`, item.role, `${item.org}\n${item.details}\n${(item.badges || []).join(", ")}`, "index.html#leadership", { section: "leadership" });
});

(portfolio.awards || []).forEach((item, index) => {
  add(`award-${index + 1}`, item.title, `${item.kicker}\n${item.desc}\n${(item.badges || []).join(", ")}`, "index.html#awards", { section: "awards" });
});

(portfolio.personal?.items || []).forEach((item, index) => {
  add(`personal-${index + 1}`, item.label, item.detail, "index.html#personal", { section: "personal", optional: true });
});

add("technology", "Portfolio and Tyla technology", (assistant.technology || []).join("\n"), "index.html#home", { section: "technology" });
add("tyla-identity", "Who is Tyla?", assistant.identity || "", "index.html#home", { section: "assistant" });

const approvedFaqPath = path.join(__dirname, "..", "EDIT_HERE", "rag", "faq.md");
if (fs.existsSync(approvedFaqPath)) {
  const faqContent = fs.readFileSync(approvedFaqPath, "utf8");
  const faqSectionsOf = (content) => [...content.matchAll(/^##\s+(.+?)\s*\n([\s\S]*?)(?=^##\s+|\s*$)/gm)]
    .map((match) => [match[1].trim(), match[2].trim()]);
  // Private FAQ entries replace public ones with the same heading, and add any new ones.
  const merged = new Map(faqSectionsOf(faqContent));
  const privateFaqPath = path.join(privateDir, "current-role-faq.md");
  if (revealCurrentRole && fs.existsSync(privateFaqPath)) {
    faqSectionsOf(fs.readFileSync(privateFaqPath, "utf8")).forEach(([heading, body]) => merged.set(heading, body));
  }
  const faqSections = [...merged.entries()];
  if (faqSections.length) {
    faqSections.forEach(([heading, body], index) => {
      add(
        `faq-${slugify(heading) || index + 1}`,
        heading,
        `${heading}\n${body}`,
        "index.html#home",
        { section: "assistant", type: "approved-faq" }
      );
    });
  } else {
    add("approved-faq", "Approved Tyla FAQ", faqContent, "index.html#home", { section: "assistant", type: "approved-faq" });
  }
}

const output = {
  version: portfolio.config.contentVersion,
  owner: portfolio.config.name,
  generatedAt: new Date().toISOString(),
  // Tells api/tyla.mjs to decline current-role questions instead of answering from older roles.
  privacy: revealCurrentRole
    ? { currentRoleHidden: false }
    : { currentRoleHidden: true, hiddenRoleAnswer: portfolio.privacy?.hiddenRoleAnswer || "Subha's current role isn't shared on this portfolio yet." },
  documents,
  links: (portfolio.contacts || []).map((item) => ({ label: item.label, type: item.type, value: item.value })),
  tone: assistant.tone
};

const ragDir = path.join(__dirname, "..", "EDIT_HERE", "rag");
fs.mkdirSync(ragDir, { recursive: true });
fs.writeFileSync(path.join(ragDir, "portfolio-knowledge.json"), JSON.stringify(output, null, 2));

const tone = assistant.tone || {};
const toneLines = [
  `# ${assistant.name || "Portfolio Assistant"} Tone`,
  "",
  tone.summary || "",
  "",
  ...(tone.rules || []).map((rule) => `- ${rule}`)
].join("\n").trim() + "\n";
fs.writeFileSync(path.join(ragDir, "tone.md"), toneLines);

const manifest = {
  version: portfolio.config.contentVersion,
  generatedAt: output.generatedAt,
  documentCount: documents.length,
  source: "EDIT_HERE/portfolio-data.js",
  output: "EDIT_HERE/rag/portfolio-knowledge.json",
  retrieval: "Server-side intent-aware lexical ranking returns at most six relevant portfolio chunks, with simple current-project questions narrowed to that case study; the full knowledge set is never placed in the model prompt."
};
fs.writeFileSync(path.join(ragDir, "knowledge-manifest.json"), JSON.stringify(manifest, null, 2));

console.log(`Exported ${documents.length} portfolio knowledge documents.`);
console.log(revealCurrentRole
  ? "Current role is REVEALED: it is in Tyla's knowledge and EDIT_HERE/private/ will be deployed."
  : "Current role is HIDDEN: it is left out of Tyla's knowledge, and EDIT_HERE/private/ is excluded from deploys and git.");
