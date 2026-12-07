(function () {
  "use strict";

  const data = window.PORTFOLIO;
  if (!data) return;

  const byId = (id) => document.getElementById(id);
  const escapeHtml = (value) => String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
  const setHtml = (id, html) => {
    const element = byId(id);
    if (element) element.innerHTML = html;
  };
  const imageName = (path) => String(path || "").split("/").pop() || "image";
  const imageBase = data.config?.imageBase || "EDIT_HERE/media";

  const icons = {
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.1c.5-1 1.9-2.2 4-2.2 4.3 0 5.1 2.8 5.1 6.5V24h-4v-8.4c0-2 0-4.6-2.8-4.6s-3.2 2.2-3.2 4.5V24H8V8z"/></svg>',
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5A12 12 0 0 0 8.2 23.9c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1.5 2.1 3.5 1.5.1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.6 11.6 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>',
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 4h20v16H2V4zm10 9 8-5V6l-8 5-8-5v2l8 5z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.8-.4 1.2-.3 1.3.4 2.7.6 4.1.6.7 0 1.3.6 1.3 1.3v3.5c0 .7-.6 1.3-1.3 1.3C10.4 21.6 2.4 13.6 2.4 3.3 2.4 2.6 3 2 3.7 2h3.5c.7 0 1.3.6 1.3 1.3 0 1.4.2 2.8.6 4.1.1.4 0 .9-.3 1.2l-2.2 2.2z"/></svg>',
    website: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-2.9a15.6 15.6 0 0 0-1.2-3.2A8 8 0 0 1 18.9 8zM12 4c.8 1.1 1.4 2.5 1.8 4h-3.6c.4-1.5 1-2.9 1.8-4zM4.3 14a8 8 0 0 1 0-4h3.3a17 17 0 0 0 0 4H4.3zm.8 2h2.9c.3 1.2.7 2.3 1.2 3.2A8 8 0 0 1 5.1 16zm2.9-8H5.1a8 8 0 0 1 4.1-3.2C8.7 5.7 8.3 6.8 8 8zm4 12c-.8-1.1-1.4-2.5-1.8-4h3.6c-.4 1.5-1 2.9-1.8 4zm2.2-6h-4.4a15 15 0 0 1 0-4h4.4a15 15 0 0 1 0 4zm.5 5.2c.5-.9.9-2 1.2-3.2h2.9a8 8 0 0 1-4.1 3.2zM16.4 14a17 17 0 0 0 0-4h3.3a8 8 0 0 1 0 4h-3.3z"/></svg>',
    handshake: '<svg class="handshake-svg" viewBox="0 0 560 560" aria-hidden="true"><path fill="currentColor" d="M212 73h74l-39 214 82-72 25-142h74L354 487h-74l39-214-82 72-25 142h-74L212 73z"/></svg>'
  };

  const badges = (items) => items?.length
    ? `<div class="badge-row">${items.map((item) => `<span class="badge">${escapeHtml(item)}</span>`).join("")}</div>`
    : "";
  const contactHref = (contact) => contact.type === "email" ? `mailto:${contact.value}` : contact.type === "phone" ? `tel:${contact.value}` : contact.value;
  const externalAttrs = (href) => /^https?:/i.test(href) ? ' target="_blank" rel="noopener noreferrer"' : "";

  function monthIndex(value) {
    const match = /^(\d{4})-(\d{2})$/.exec(String(value || ""));
    if (!match) return null;
    return Number(match[1]) * 12 + Number(match[2]) - 1;
  }

  function experienceLabel() {
    const months = new Set();
    const now = new Date();
    const currentMonth = now.getFullYear() * 12 + now.getMonth();
    (data.experience?.fullTime || []).forEach((role) => {
      if (role.countForExperience === false) return;
      const start = monthIndex(role.startDate);
      const end = role.endDate ? monthIndex(role.endDate) : currentMonth;
      if (start === null || end === null || end <= start) return;
      for (let month = start; month < end; month += 1) months.add(month);
    });
    if (!months.size) return "4+";
    const years = Math.floor((months.size / 12) * 2) / 2;
    return `${Number.isInteger(years) ? years.toFixed(0) : years.toFixed(1)}+`;
  }

  function renderIdentity() {
    const name = data.config?.name;
    if (!name) return;
    document.querySelectorAll("[data-brand-name]").forEach((element) => { element.textContent = name; });
    if (byId("heroNameText")) byId("heroNameText").textContent = name;
    document.title = `${name} | Data Analyst & AI Solutions Builder`;
  }

  function renderHero() {
    const hero = data.hero;
    if (!hero) return;
    const photo = byId("profilePhoto");
    if (photo) {
      photo.src = hero.photo || "";
      photo.alt = hero.photoAlt || "";
    }
    if (byId("profileHeadline")) {
      byId("profileHeadline").textContent = hero.headline || "";
      byId("profileHeadline").style.whiteSpace = "pre-line";
    }
    if (byId("profileSummary")) {
      byId("profileSummary").textContent = hero.summary || "";
      byId("profileSummary").hidden = !hero.summary;
    }
    if (byId("heroRole")) byId("heroRole").textContent = hero.role || "";
    const highlight = hero.noteHighlight ? `<span class="comment terminal-note-highlight"># ${escapeHtml(hero.noteHighlight)}</span>` : "";
    setHtml("heroNote", highlight + escapeHtml(hero.note || ""));
    const years = experienceLabel();
    setHtml("profileStats", (hero.facts || []).map((fact) => {
      const value = fact.value === "auto" || (fact.key === "experienceYears" && !fact.value) ? years : fact.value;
      // A secondary note (e.g. "UPE Honor Society") sits on the same line as the label.
      const label = fact.secondary ? `${fact.label} · ${fact.secondary}` : fact.label;
      const valueSuffix = fact.valueSuffix ? `<em class="profile-stat-suffix">${escapeHtml(fact.valueSuffix)}</em>` : "";
      return `<div class="profile-stat${fact.compact ? " profile-stat-compact" : ""}"><strong>${escapeHtml(value)}${valueSuffix}</strong><span>${escapeHtml(label)}</span></div>`;
    }).join(""));
    setHtml("heroDetails", (hero.details || []).map((item) => {
      const value = item.key === "experience" && item.value === "auto" ? `${years} years` : item.value;
      // Python-style values: strings in quotes, arrays as lists.
      const pyString = (text) => `<span class="py-str">"${escapeHtml(text)}"</span>`;
      const pyValue = Array.isArray(value)
        ? `<span class="muted-code">[</span>${value.map(pyString).join('<span class="muted-code">, </span>')}<span class="muted-code">]</span>`
        : pyString(value);
      return `<div><span class="key">${escapeHtml(item.key)}</span><span class="operator">=</span><span class="value${item.emphasis ? " success" : ""}">${pyValue}</span></div>`;
    }).join(""));
    setHtml("heroActions", (hero.actions || []).map((action) => `<a class="btn ${escapeHtml(action.style || "ghost")}" href="${escapeHtml(action.href)}">${escapeHtml(action.label)}</a>`).join(""));
  }

  function renderSectionCopy() {
    Object.entries(data.sections || {}).forEach(([key, copy]) => {
      document.querySelectorAll(`[data-section="${key}"]`).forEach((section) => {
        const eyebrow = section.querySelector("[data-section-eyebrow]");
        const title = section.querySelector("[data-section-title]");
        const description = section.querySelector("[data-section-description]");
        if (eyebrow) {
          eyebrow.textContent = copy.eyebrow || "";
          eyebrow.hidden = !copy.eyebrow;
        }
        if (title) title.textContent = copy.title || "";
        if (description) {
          description.textContent = copy.description || "";
          description.hidden = !copy.description;
        }
        if (key === "experience") {
          if (byId("fullTimeLabel")) byId("fullTimeLabel").textContent = copy.fullTimeLabel || "";
          if (byId("previousFullTimeToggleLabel")) byId("previousFullTimeToggleLabel").textContent = copy.previousFullTimeLabel || "Earlier full-time experience";
          if (byId("partTimeToggleLabel")) byId("partTimeToggleLabel").textContent = copy.partTimeLabel || "Part-time experience";
        }
      });
    });
  }

  function renderNav() {
    setHtml("navLinks", (data.nav || []).map((item) => `<a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`).join(""));
  }

  function renderContacts() {
    const contacts = data.contacts || [];
    setHtml("contactInline", contacts.map((contact) => {
      const href = contactHref(contact);
      return `<a class="icon-link${contact.type === "handshake" ? " handshake-link" : ""}" href="${escapeHtml(href)}"${externalAttrs(href)} aria-label="${escapeHtml(contact.label)}">${icons[contact.type] || icons.website}</a>`;
    }).join(""));
    const connectTypes = new Set(["email", "linkedin", "github", "handshake"]);
    const buttons = contacts.filter((contact) => connectTypes.has(contact.type)).map((contact) => {
      const href = contactHref(contact);
      return `<a class="connect-btn" href="${escapeHtml(href)}"${externalAttrs(href)}>${icons[contact.type] || icons.website}<span>${escapeHtml(contact.label)}</span></a>`;
    }).join("");
    setHtml("siteFooter", `<div class="connect-footer"><div class="connect-copy"><span class="eyebrow">Contact</span><h2>Let's discuss the opportunity</h2><p>Hiring for data, analytics, or AI-enabled delivery? I'd be glad to share how my experience could support your team.</p></div><div class="connect-actions">${buttons}</div></div>`);
  }

  function experienceCard(job, compact = false) {
    const steps = (job.points || []).map((point, index) => `<div class="step"><span>${String(index + 1).padStart(2, "0")}</span><p><strong>${escapeHtml(point.title)}</strong> ${escapeHtml(point.body)}</p></div>`).join("");
    return `<article class="card standout-card${compact ? " previous-role-card" : ""}"><div class="logo-row"><div class="logo-box"><img src="${escapeHtml(job.logo)}" alt="${escapeHtml(job.alt)}" loading="lazy" decoding="async"></div><div><h3>${escapeHtml(job.company)}</h3><p class="exp-role">${escapeHtml(job.meta)}</p>${job.dates ? `<p class="exp-dates">${escapeHtml(job.dates)}</p>` : ""}${job.location ? `<p class="exp-location">${escapeHtml(job.location)}</p>` : ""}</div></div><div class="steps standout-steps">${steps}</div></article>`;
  }

  function renderExperience() {
    const experience = data.experience || {};
    const limit = Number(data.layout?.recentExperience) || 2;
    const currentRank = new Date().getFullYear() * 12 + new Date().getMonth() + 1;
    const rankRole = (role) => role.endDate ? monthIndex(role.endDate) ?? 0 : role.startDate ? currentRank : 0;
    const fullTime = [...(experience.fullTime || [])].sort((a, b) => rankRole(b) - rankRole(a));
    setHtml("expFullTime", fullTime.slice(0, limit).map((job) => experienceCard(job)).join(""));
    setHtml("expPreviousFullTime", fullTime.slice(limit).map((job) => experienceCard(job, true)).join(""));
    setHtml("expPartTime", (experience.partTime || []).map((role) => `<article class="mini-card"><div class="logo-box"><img src="${escapeHtml(role.logo)}" alt="${escapeHtml(role.alt)}" loading="lazy" decoding="async"></div><div><h3>${escapeHtml(role.title)}</h3><p>${escapeHtml(role.org)} · ${escapeHtml(role.desc)}</p></div></article>`).join(""));
  }

  function renderEducation() {
    setHtml("educationGrid", (data.education || []).map((item) => `<article class="card"><div class="logo-row education-logo-row"><div class="logo-box"><img src="${escapeHtml(item.logo)}" alt="${escapeHtml(item.alt)}" loading="lazy" decoding="async"></div><div><h3>${escapeHtml(item.school)}</h3><p>${(item.lines || []).map(escapeHtml).join("<br>")}</p></div></div>${badges(item.badges)}</article>`).join(""));
  }

  function projectLink(project) {
    if (project.page) return project.page;
    if (project.slug) return `project.html?id=${encodeURIComponent(project.slug)}`;
    if (project.repo) return `https://github.com/${data.config?.githubUser || ""}/${project.repo}`;
    return "#projects";
  }

  function projectTile(project, index, extraClass = "") {
    const href = projectLink(project);
    const classes = ["pj-tile", project.size ? `pj-size-${escapeHtml(project.size)}` : "", extraClass].filter(Boolean).join(" ");
    return `<a class="${classes}" data-project-index="${index + 1}" data-project-name="${escapeHtml(project.name)}" href="${escapeHtml(href)}"${externalAttrs(href)} aria-label="Open ${escapeHtml(project.name)} project"><img src="${escapeHtml(project.thumb)}" alt="${escapeHtml(project.name)} preview" loading="lazy" decoding="async"><span class="pj-txt"><span class="pj-cat">${escapeHtml(project.category)}</span><h3 class="pj-name">${escapeHtml(project.name)}</h3></span><span class="pj-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span></a>`;
  }

  function renderProjects() {
    const projects = data.projects || [];
    const limit = Number(data.layout?.projectsHome) || 4;
    const featured = projects.slice(0, limit);
    const rest = projects.slice(limit);
    setHtml("projectsBento", featured.map((project, index) => projectTile(project, index)).join(""));
    if (!rest.length) {
      setHtml("projectsMore", "");
      return;
    }
    const slides = rest.map((project, index) => projectTile(project, index + limit, "pj-slide")).join("");
    setHtml("projectsMore", `<button class="project-more-toggle" id="projectMoreToggle" type="button" aria-expanded="false" aria-controls="projectSlider"><span>More</span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></i></button><div class="project-slider" id="projectSlider" hidden><button class="project-slider-btn prev" type="button" data-slide="-1" aria-label="Previous projects"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button><div class="project-slider-track" id="projectSliderTrack" tabindex="0" aria-label="More projects">${slides}</div><p class="project-swipe-hint" aria-hidden="true">Swipe to see more <i><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></i></p><button class="project-slider-btn next" type="button" data-slide="1" aria-label="Next projects"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>`);
  }

  function renderLeadership() {
    setHtml("leadershipCoverflow", (data.leadership || []).map((item) => `<article class="leader-card"><div class="logo-row"><div class="logo-box"><img src="${escapeHtml(item.logo)}" alt="${escapeHtml(item.logoAlt)}" loading="lazy" decoding="async"></div><div><h3>${escapeHtml(item.role)}</h3><p>${escapeHtml(item.org)}</p></div></div><div class="media image-slot" data-name="${escapeHtml(imageName(item.image))}"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.role)} at ${escapeHtml(item.org)}" loading="lazy" decoding="async"></div><p class="leader-details">${escapeHtml(item.details)}</p></article>`).join(""));
  }

  function renderSkills() {
    const groups = data.skills || [];
    const totalTools = groups.reduce((sum, group) => sum + (group.items || []).length, 0);
    const tabs = groups.map((group, index) => `<button class="skill-tab" id="skill-tab-${index + 1}" type="button" role="tab" aria-selected="${index === 0}" aria-controls="skill-panel-${index + 1}" tabindex="${index === 0 ? "0" : "-1"}" data-skill-tab="${index + 1}"><span>${escapeHtml(group.title)}</span><small>${(group.items || []).length}</small></button>`).join("");
    const panels = groups.map((group, index) => {
      const items = (group.items || []).map((skill) => `<span class="skill-pill"><img src="${imageBase}/icons/skills/${escapeHtml(skill.icon)}" alt="" aria-hidden="true" loading="lazy" decoding="async">${escapeHtml(skill.label)}</span>`).join("");
      return `<section class="skill-panel" id="skill-panel-${index + 1}" role="tabpanel" aria-labelledby="skill-tab-${index + 1}" data-skill-panel="${index + 1}"${index === 0 ? "" : " hidden"}><div class="skill-panel-head"><div><p class="eyebrow">Selected area</p><h3>${escapeHtml(group.title)}</h3></div><span>${(group.items || []).length} tools</span></div><div class="skill-icons">${items}</div></section>`;
    }).join("");
    const dots = groups.map((group, index) => `<button class="skill-dot${index === 0 ? " active" : ""}" type="button" data-skill-dot="${index}" aria-label="Show ${escapeHtml(group.title)}" aria-pressed="${index === 0}"></button>`).join("");
    setHtml("skillGrid", `<div class="skill-explorer"><div class="skill-summary" aria-label="${groups.length} skill areas and ${totalTools} tools"><strong>${groups.length}</strong><span>skill areas</span><i></i><strong>${totalTools}</strong><span>tools</span><span class="skill-swipe-hint" aria-hidden="true">Swipe →</span></div><div class="skill-tablist" role="tablist" aria-label="Skill areas">${tabs}</div><div class="skill-panels" id="skillTrack">${panels}</div><div class="skill-carousel-controls"><button class="round-btn skill-nav" type="button" data-skill-step="-1" aria-label="Previous skill area">‹</button><div class="skill-dots">${dots}</div><button class="round-btn skill-nav" type="button" data-skill-step="1" aria-label="Next skill area">›</button></div></div>`);
  }

  function contentDateRank(item) {
    if (/progress/i.test(item?.status || "")) return 999999;
    const explicit = String(item?.sortDate || "").match(/(\d{4})-(\d{2})/);
    if (explicit) return Number(explicit[1]) * 100 + Number(explicit[2]);
    const text = [item?.desc, item?.kicker, item?.title].filter(Boolean).join(" ");
    const monthNames = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
    const dated = text.match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(20\d{2})\b/i);
    if (dated) return Number(dated[2]) * 100 + monthNames[dated[1].slice(0, 3).toLowerCase()];
    const years = [...text.matchAll(/\b(20\d{2})\b/g)].map((match) => Number(match[1]));
    return years.length ? Math.max(...years) * 100 + 12 : 0;
  }

  function renderCertifications() {
    const certifications = [...(data.certifications || [])].sort((a, b) => (Number(a.displayOrder) || 9999) - (Number(b.displayOrder) || 9999) || contentDateRank(b) - contentDateRank(a));
    setHtml("certStack", certifications.map((item, index) => {
      const inProgress = /progress/i.test(item.status || "");
      // Earlier cards sit on top of the overlapping stack, so the first (DP-800) is the one in full view.
      return `<article class="cert-stack-card ${inProgress ? "progress" : "completed"}" style="--stack:${certifications.length - index}"><span class="cert-icon"><img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.alt)}" loading="lazy" decoding="async"></span><p class="eyebrow">${escapeHtml(item.status || (inProgress ? "In Progress" : "Completed"))}</p><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.desc)}</p></article>`;
    }).join(""));
  }

  function awardNode(item, index) {
    return `<button class="award-orbit-node${index === 0 ? " active" : ""}" type="button" data-img="${escapeHtml(item.img)}" data-alt="${escapeHtml(item.alt)}" data-kicker="${escapeHtml(item.kicker)}" data-title="${escapeHtml(item.title)}" data-desc="${escapeHtml(item.desc)}" data-badges="${escapeHtml((item.badges || []).join("|"))}" aria-pressed="${index === 0}" aria-controls="awardFocus"><span class="award-node-thumb"><img src="${escapeHtml(item.img)}" alt="" aria-hidden="true" loading="lazy" decoding="async"></span><span><strong>${escapeHtml(item.label)}</strong><small>${escapeHtml(item.kicker)}</small></span></button>`;
  }

  function renderAwards() {
    const stage = byId("awardStage");
    const awards = data.awards || [];
    if (!stage || !awards.length) return;
    const first = awards[0];
    stage.innerHTML = `<article class="award-focus-card" id="awardFocus" aria-live="polite"><div class="award-focus-media image-slot" data-name="${escapeHtml(imageName(first.img))}"><img src="${escapeHtml(first.img)}" alt="${escapeHtml(first.alt)}" loading="lazy" decoding="async"></div><div class="award-focus-copy"><span class="award-focus-kicker">${escapeHtml(first.kicker)}</span><h3>${escapeHtml(first.title)}</h3><p>${escapeHtml(first.desc)}</p>${badges(first.badges)}</div></article><div class="award-node-grid" id="awardNodeGrid">${awards.map(awardNode).join("")}</div>`;
  }

  function personalPosition(index, count) {
    const curated = [[50, 15, 126], [17, 31, 104], [82, 30, 100], [22, 70, 96], [55, 72, 112], [82, 68, 94]];
    if (count <= curated.length) return curated[index];
    const outerCount = Math.min(8, Math.ceil(count * 0.62));
    if (index < outerCount) {
      const angle = -Math.PI / 2 + (Math.PI * 2 * index) / outerCount;
      return [50 + Math.cos(angle) * 38, 50 + Math.sin(angle) * 36, 92 + (index % 3) * 9];
    }
    const innerIndex = index - outerCount;
    const innerCount = count - outerCount;
    const angle = -Math.PI / 2 + Math.PI / Math.max(3, innerCount) + (Math.PI * 2 * innerIndex) / innerCount;
    return [50 + Math.cos(angle) * 20, 50 + Math.sin(angle) * 19, 82 + (innerIndex % 2) * 8];
  }

  function renderPersonal() {
    const personal = data.personal;
    if (!personal) return;
    if (byId("personalGateTitle")) byId("personalGateTitle").textContent = personal.title || "";
    if (byId("personalTeaser")) byId("personalTeaser").textContent = personal.teaser || "";
    if (byId("personalIntro")) {
      byId("personalIntro").textContent = personal.intro || "";
      // No intro text: hide the empty row so the bubbles sit right under the switch.
      const head = byId("personalIntro").closest(".personal-panel-head");
      if (head) head.hidden = !personal.intro;
    }
    const items = personal.items || [];
    if (!items.length) return;
    const defaultIndex = Math.max(0, items.findIndex((item) => item.id === personal.defaultItem));
    const first = items[defaultIndex] || items[0];
    const orbs = items.map((item, index) => {
      const [x, y, size] = personalPosition(index, items.length);
      const active = index === defaultIndex;
      return `<button class="personal-orb${active ? " active" : ""}" type="button" data-personal-item="${escapeHtml(item.id)}" aria-pressed="${active}" style="--orb-x:${x.toFixed(1)}%;--orb-y:${y.toFixed(1)}%;--orb-size:${size}px"><span class="orb-bubble" aria-hidden="true"></span><img src="${escapeHtml(item.image)}" alt="" aria-hidden="true" loading="lazy" decoding="async"><strong>${escapeHtml(item.label)}</strong></button>`;
    }).join("");
    setHtml("personalStage", `<div class="personal-orb-view"><div class="personal-orb-field" id="personalOrbField">${orbs}</div><article class="personal-detail-card" id="personalDetail" aria-live="polite"><figure class="personal-photo-frame"><img class="personal-detail-photo" src="${escapeHtml(first.image)}" alt="${escapeHtml(first.alt)}"></figure><div><h3>${escapeHtml(first.label)}</h3><p>${escapeHtml(first.detail)}</p></div></article></div>`);
  }

  function wireImageFallbacks() {
    document.querySelectorAll(".image-slot img").forEach((image) => {
      image.addEventListener("error", () => {
        image.parentElement?.classList.add("placeholder");
        image.remove();
      }, { once: true });
    });
  }

  renderIdentity();
  renderHero();
  renderSectionCopy();
  renderNav();
  renderContacts();
  renderExperience();
  renderEducation();
  renderProjects();
  renderLeadership();
  renderSkills();
  renderCertifications();
  renderAwards();
  renderPersonal();
  wireImageFallbacks();
})();
