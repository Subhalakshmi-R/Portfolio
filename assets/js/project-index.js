(function () {
  "use strict";

  const data = window.PORTFOLIO || {};
  const container = document.getElementById("projectArchive");
  if (!container) return;

  const escapeHtml = (value) => String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
  const externalAttrs = (href) => /^https?:/i.test(href) ? ' target="_blank" rel="noopener noreferrer"' : "";
  const projectLink = (project) => project.page || (project.slug ? `project.html?id=${encodeURIComponent(project.slug)}` : project.repo ? `https://github.com/${data.config?.githubUser || ""}/${project.repo}` : "index.html#projects");

  document.querySelectorAll("[data-brand-name]").forEach((element) => { element.textContent = data.config?.name || "Portfolio"; });
  document.title = `Projects | ${data.config?.name || "Portfolio"}`;

  container.innerHTML = (data.projects || []).map((project, index) => {
    const href = projectLink(project);
    return `<a class="archive-card" href="${escapeHtml(href)}"${externalAttrs(href)} data-project-name="${escapeHtml(project.name)}"><div class="archive-media"><img src="${escapeHtml(project.thumb)}" alt="${escapeHtml(project.name)} preview" loading="lazy" decoding="async"></div><div class="archive-copy"><span>${String(index + 1).padStart(2, "0")} · ${escapeHtml(project.category)}</span><h2>${escapeHtml(project.name)}</h2><p>${escapeHtml(project.summary || "Open the case study to explore the project.")}</p></div></a>`;
  }).join("");

  container.addEventListener("click", (event) => {
    const link = event.target.closest(".archive-card[data-project-name]");
    if (!link) return;
    try {
      const id = String(data.assistant?.id || data.assistant?.name || "assistant").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "assistant";
      sessionStorage.setItem(`subhaPortfolioAssistant:${id}:pending`, JSON.stringify({ emotion: "curious", message: `Let's explore ${link.dataset.projectName}.` }));
    } catch (_) {}
  });
})();
