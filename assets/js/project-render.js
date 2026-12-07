(function () {
  "use strict";

  const data = window.PORTFOLIO || {};
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || "";
  const project = (data.projects || []).find((item) => item.slug === id);
  const hero = document.getElementById("projectHero");
  const sections = document.getElementById("projectSections");
  const escapeHtml = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const external = (url) => /^https?:/i.test(url || "") ? ' target="_blank" rel="noopener noreferrer"' : "";

  document.querySelectorAll("[data-brand-name]").forEach((element) => {
    element.textContent = data.config?.name || "Portfolio";
  });

  if (!project) {
    document.title = `Project not found | ${data.config?.name || "Portfolio"}`;
    hero.innerHTML = '<div><p class="eyebrow">Project</p><h1>Project not found</h1><p class="sub">This project is not available in the current content file.</p></div>';
    return;
  }

  document.title = `${project.name} | ${data.config?.name || "Portfolio"}`;
  const tools = project.tools || [];
  const stats = project.stats || [];
  hero.innerHTML = `<div><p class="eyebrow">${escapeHtml(project.category || "Project")}</p><h1>${escapeHtml(project.name)}</h1><p class="sub">${escapeHtml(project.summary || "Project details are being prepared.")}</p>${tools.length ? `<div class="meta-row">${tools.map((tool) => `<span class="badge">${escapeHtml(tool)}</span>`).join("")}</div>` : ""}</div>${stats.length ? `<div class="stats">${stats.map((stat) => `<div class="stat"><strong>${escapeHtml(stat.value)}</strong><span>${escapeHtml(stat.label)}</span></div>`).join("")}</div>` : ""}`;

  const blocks = [];
  if ((project.highlights || []).length) blocks.push(`<section class="section"><h2>Highlights</h2><ul class="points">${project.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>`);
  (project.sections || []).forEach((section) => {
    const points = (section.points || []).length ? `<ul class="points">${section.points.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : "";
    blocks.push(`<section class="section"><h2>${escapeHtml(section.title)}</h2>${section.body ? `<p class="lede">${escapeHtml(section.body)}</p>` : ""}${points}</section>`);
  });
  if ((project.gallery || []).length) blocks.push(`<section class="section"><h2>Gallery</h2><div class="fig-grid">${project.gallery.map((item) => `<figure class="shot"><img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt || project.name)}" loading="lazy" decoding="async"><figcaption>${escapeHtml(item.caption || "")}</figcaption></figure>`).join("")}</div></section>`);
  const links = project.links || [];
  if (links.length || project.repo) {
    const allLinks = [...links];
    if (project.repo) allLinks.push({ label: "GitHub", url: `https://github.com/${data.config?.githubUser || ""}/${project.repo}` });
    blocks.push(`<section class="section"><h2>Links</h2><div class="link-cards">${allLinks.map((item) => `<a class="link-card" href="${escapeHtml(item.url)}"${external(item.url)}><span class="lc-title">${escapeHtml(item.label || "Open link")}</span>${item.description ? `<span class="lc-sub">${escapeHtml(item.description)}</span>` : ""}</a>`).join("")}</div></section>`);
  }
  if (!blocks.length) blocks.push('<section class="section"><h2>Overview</h2><p class="lede">A detailed case study for this project is being prepared.</p></section>');
  sections.innerHTML = blocks.join("");
})();
