(function () {
  "use strict";

  if (window.__portfolioAssistantLoaded) return;
  window.__portfolioAssistantLoaded = true;

  const portfolio = window.PORTFOLIO || {};
  const assistant = portfolio.assistant || {};
  const scriptUrl = document.currentScript?.src || "";
  const siteRoot = scriptUrl ? new URL("../../", scriptUrl) : new URL("./", window.location.href);
  const assistantName = assistant.name || "Portfolio Assistant";
  const assistantId = String(assistant.id || assistantName).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "assistant";
  const localStore = (() => { try { return window.localStorage; } catch (_) { return null; } })();
  const sessionStore = (() => { try { return window.sessionStorage; } catch (_) { return null; } })();
  const key = (name) => `subhaPortfolioAssistant:${assistantId}:${name}`;
  const storage = {
    hidden: key("hidden"), intro: key("intro"), pending: key("pending"), experience: key("experience"),
    leadership: key("leadership")
  };
  const emotionClasses = ["hf-wave", "hf-happy", "hf-curious", "hf-surprised", "hf-proud", "hf-blushing"];
  const TRANSFERABLE_SKILLS = {
    qlik: { to: "Power BI", note: "a comparable BI and dashboarding tool" },
    looker: { to: "Power BI", note: "a comparable BI and dashboarding tool" },
    lookerstudio: { to: "Power BI", note: "a comparable BI and dashboarding tool" },
    googledatastudio: { to: "Power BI", note: "a comparable BI and dashboarding tool" },
    domo: { to: "Power BI", note: "a comparable BI and dashboarding tool" },
    sisense: { to: "Power BI", note: "a comparable BI and dashboarding tool" },
    metabase: { to: "Power BI", note: "a comparable BI and dashboarding tool" },
    mysql: { to: "SQL", note: "a relational database, similar to her SQL and Oracle PL/SQL work" },
    postgresql: { to: "SQL", note: "a relational database, similar to her SQL and Oracle PL/SQL work" },
    postgres: { to: "SQL", note: "a relational database, similar to her SQL and Oracle PL/SQL work" },
    mongodb: { to: "SQL", note: "a database platform, related to her SQL and Oracle PL/SQL background" },
    sqlserver: { to: "SQL", note: "a relational database, similar to her SQL and Oracle PL/SQL work" },
    gcp: { to: "AWS", note: "a comparable cloud platform" },
    googlecloud: { to: "AWS", note: "a comparable cloud platform" },
    kubernetes: { to: "Docker", note: "a related containerization and deployment tool" },
    vuejs: { to: "React", note: "a comparable front-end framework" },
    vue: { to: "React", note: "a comparable front-end framework" },
    angular: { to: "React", note: "a comparable front-end framework" },
    svelte: { to: "React", note: "a comparable front-end framework" },
    javascript: { to: "React", note: "related front-end and API development experience" },
    java: { to: "Python", note: "a comparable general-purpose programming language" },
    cplusplus: { to: "Python", note: "a comparable programming language" },
    csharp: { to: "Python", note: "a comparable programming language" },
    ruby: { to: "Python", note: "a comparable programming language" },
    golang: { to: "Python", note: "a comparable programming language" },
    trello: { to: "Jira", note: "a comparable project-tracking tool" },
    asana: { to: "Jira", note: "a comparable project-tracking tool" },
    mondaycom: { to: "Jira", note: "a comparable project-tracking tool" },
    clickup: { to: "Jira", note: "a comparable project-tracking tool" },
    kanban: { to: "Jira", note: "a comparable board-based tracking tool she used for delivery traceability in SpendWise" },
    notion: { to: "Confluence", note: "a comparable documentation tool" },
    salesforce: { to: "Pega 8.X", note: "a comparable case-management and workflow platform" },
    servicenow: { to: "Pega 8.X", note: "a comparable case-management and workflow platform" },
    zendesk: { to: "Pega 8.X", note: "a comparable case-management platform" },
    databricks: { to: "PySpark", note: "a comparable big-data platform" },
    bigquery: { to: "PySpark", note: "a comparable large-scale data warehouse" },
    redshift: { to: "PySpark", note: "a comparable large-scale data warehouse" },
    gitlab: { to: "Git/GitHub", note: "a comparable version-control platform" },
    bitbucket: { to: "Git/GitHub", note: "a comparable version-control platform" },
    tensorflow: { to: "Python", note: "related machine-learning experience" },
    pytorch: { to: "Python", note: "related machine-learning experience" },
    keras: { to: "Python", note: "related machine-learning experience" },
    soapui: { to: "Postman", note: "a comparable API-testing tool" },
    insomnia: { to: "Postman", note: "a comparable API-testing tool" },
    splunk: { to: "Kibana", note: "a comparable log-analytics tool" },
    datadog: { to: "Kibana", note: "a comparable observability tool" },
    grafana: { to: "Kibana", note: "a comparable observability and dashboarding tool" },
    newrelic: { to: "Kibana", note: "a comparable observability tool" },
    visio: { to: "Lucidchart", note: "a comparable diagramming tool" },
    drawio: { to: "Lucidchart", note: "a comparable diagramming tool" },
    miro: { to: "Lucidchart", note: "a comparable diagramming and whiteboarding tool" }
  };
  let bubbleTimer;
  let animationTimer;

  const escapeHtml = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const read = (store, item) => { try { return store?.getItem(item); } catch (_) { return null; } };
  const write = (store, item, value) => { try { store?.setItem(item, value); } catch (_) {} };
  const remove = (store, item) => { try { store?.removeItem(item); } catch (_) {} };
  const ragConfig = () => window.PORTFOLIO_ASSISTANT_RAG_CONFIG || {};
  const expandSubhaAlias = (value) => String(value || "").replace(/subhalakshmi(\s+ramasundaram)?/gi, "Subha");
  const hasWord = (haystack, term) => {
    if (!term) return false;
    if (term.length <= 3 || /[+#.]/.test(term)) return ` ${haystack} `.includes(` ${term} `);
    return haystack.includes(term);
  };
  const contactHref = (contact) => contact.type === "email" ? `mailto:${contact.value}` : contact.type === "phone" ? `tel:${contact.value}` : contact.value;
  const resolveSiteAsset = (value) => {
    try { return new URL(value, siteRoot).href; } catch (_) { return String(value || ""); }
  };
  // ----- Seasonal Tyla: outfit image + 3D particles behind her -----
  const SEASONS = ["winter", "spring", "summer", "fall"];
  const currentSeason = () => {
    try {
      const override = new URLSearchParams(window.location.search).get("season");
      if (SEASONS.includes(override)) return override;
    } catch (_) {}
    const month = new Date().getMonth(); // 0 = January
    if (month === 11 || month <= 1) return "winter"; // Dec 1 - end of Feb
    if (month <= 4) return "spring";                 // Mar 1 - May 31
    if (month <= 7) return "summer";                 // Jun 1 - Aug 31
    return "fall";                                   // Sep 1 - Nov 30
  };
  const seasonIcons = {
    snow: '<svg width="14" height="14" viewBox="-12 -12 24 24"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M0-10V10M-8.7-5 8.7 5M-8.7 5 8.7-5"/><path d="M-2.6-7.6 0-5.2 2.6-7.6M-2.6 7.6 0 5.2 2.6 7.6M-7.9-1.5-4.5-2.6-5.3-6M7.9 1.5 4.5 2.6 5.3 6M-7.9 1.5-4.5 2.6-5.3 6M7.9-1.5 4.5-2.6 5.3-6"/></g></svg>',
    petal: '<svg width="14" height="14" viewBox="0 0 20 24"><path d="M10 23C3 18 1 11 4 5c2-4 5-4 6-1 1-3 4-3 6 1 3 6 1 13-6 18z" fill="currentColor"/><path d="M10 20c-3-4-4-8-3-12" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.4" stroke-linecap="round"/></svg>',
    blossom: '<svg width="14" height="14" viewBox="-12 -12 24 24"><g fill="currentColor"><circle cy="-6" r="5"/><circle cx="5.7" cy="-1.9" r="5"/><circle cx="3.5" cy="4.9" r="5"/><circle cx="-3.5" cy="4.9" r="5"/><circle cx="-5.7" cy="-1.9" r="5"/></g><circle r="2.8" fill="#ffd36b"/></svg>',
    leaf: '<svg width="14" height="14" viewBox="0 0 24 26"><path d="M12 1l2.2 5.2 4.3-2.1-1.1 5.1 5.2.9-4 3.4 2.2 3.1-5.3-.7-.9 5H11.4l-.9-5-5.3.7 2.2-3.1-4-3.4 5.2-.9L7.5 4.1l4.3 2.1z" fill="currentColor"/><path d="M12 7v18" stroke="#6b3a1a" stroke-opacity=".55" stroke-width="1.4" stroke-linecap="round"/></svg>',
    sparkle: '<svg width="14" height="14" viewBox="0 0 24 24"><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="currentColor"/></svg>',
    sun: '<svg width="14" height="14" viewBox="-14 -14 28 28"><g stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M0-13v4M0 9v4M-13 0h4M9 0h4M-9.2-9.2l2.8 2.8M6.4 6.4l2.8 2.8M-9.2 9.2l2.8-2.8M6.4-6.4l2.8-2.8"/></g><circle r="6.5" fill="currentColor"/></svg>'
  };
  const seasonParticles = (season) => {
    const recipes = {
      winter: [["snow", "#9ccff5"], ["snow", "#c9e6ff"], ["snow", "#7fb8e8"]],
      spring: [["petal", "#ffc3d8"], ["petal", "#ffb0cb"], ["blossom", "#ffcfe0"], ["petal", "#ffd9e6"]],
      summer: [["bubble", "#ffb347"], ["sparkle", "#ffd23f"], ["bubble", "#4fd1c5"], ["sun", "#ffc43d"], ["bubble", "#ff8a5b"]],
      fall: [["leaf", "#e8743b"], ["leaf", "#c94f1c"], ["leaf", "#f2b134"], ["leaf", "#a8461f"]]
    }[season] || [];
    const count = 14;
    let html = "";
    for (let i = 0; i < count; i += 1) {
      const [kind, color] = recipes[i % recipes.length];
      const x = ((i * 37) % 92) + 4;              // spread across the stage
      const delay = -((i * 0.83) % 5).toFixed(2);  // negative = already mid-flight on load
      const duration = (3.2 + ((i * 7) % 5) * 0.55).toFixed(1); // 3.2s - 5.4s per fall
      const size = kind === "bubble" ? 11 + ((i * 5) % 9) : 12 + ((i * 3) % 8);
      const depth = ((i * 53) % 120) - 60;          // translateZ for parallax depth
      const drift = (((i * 29) % 40) - 20);
      html += `<span class="hf-sp hf-sp-${kind}" style="--x:${x}%;--d:${delay}s;--t:${duration}s;--s:${size}px;--z:${depth}px;--dx:${drift}px;color:${color}">${seasonIcons[kind] || ""}</span>`;
    }
    return `<div class="hf-season hf-season-${season}" aria-hidden="true">${html}</div>`;
  };
  const seasonSwitchIcons = {
    winter: '<svg width="14" height="14" viewBox="-12 -12 24 24"><path d="M0-9V9M-7.8-4.5 7.8 4.5M-7.8 4.5 7.8-4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    spring: '<svg width="14" height="14" viewBox="-12 -12 24 24"><g fill="currentColor"><circle cy="-5.5" r="4.4"/><circle cx="5.2" cy="-1.7" r="4.4"/><circle cx="3.2" cy="4.5" r="4.4"/><circle cx="-3.2" cy="4.5" r="4.4"/><circle cx="-5.2" cy="-1.7" r="4.4"/></g><circle r="2.4" fill="#fff"/></svg>',
    summer: '<svg width="14" height="14" viewBox="-12 -12 24 24"><g stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M0-11v3M0 8v3M-11 0h3M8 0h3M-7.8-7.8l2.1 2.1M5.7 5.7l2.1 2.1M-7.8 7.8l2.1-2.1M5.7-5.7l2.1-2.1"/></g><circle r="5" fill="currentColor"/></svg>',
    fall: '<svg width="14" height="14" viewBox="0 0 24 26"><path d="M12 1l2.2 5.2 4.3-2.1-1.1 5.1 5.2.9-4 3.4 2.2 3.1-5.3-.7-.9 5H11.4l-.9-5-5.3.7 2.2-3.1-4-3.4 5.2-.9L7.5 4.1l4.3 2.1z" fill="currentColor"/></svg>'
  };
  const seasonSwitch = (active) => `<div class="hf-season-switch" role="radiogroup" aria-label="Preview Tyla's seasonal look">${SEASONS.map((name) => `<button type="button" role="radio" class="hf-season-btn hf-season-btn-${name}" data-season="${name}" aria-checked="${name === active}" aria-label="${name[0].toUpperCase()}${name.slice(1)} look" title="${name[0].toUpperCase()}${name.slice(1)}">${seasonSwitchIcons[name]}</button>`).join("")}</div>`;
  const ensureSeasonStyles = () => {
    if (document.getElementById("hf-season-styles")) return;
    const link = document.createElement("link");
    link.id = "hf-season-styles";
    link.rel = "stylesheet";
    link.href = resolveSiteAsset("assets/css/tyla-seasons.css");
    document.head.appendChild(link);
  };
  const safeUrl = (value) => {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
      const url = new URL(value.trim(), siteRoot);
      return ["http:", "https:", "mailto:", "tel:", "file:"].includes(url.protocol) ? url.href : "";
    } catch (_) { return ""; }
  };

  function buildAssistant() {
    const root = document.createElement("aside");
    root.id = "hf-assistant";
    if (assistant.size === "compact") root.classList.add("hf-avatar-compact");
    root.setAttribute("aria-label", `${assistantName}, ${assistant.subtitle || "portfolio assistant"}`);
    const quickPrompts = (assistant.quickPrompts || []).map((prompt) => `<button class="hf-quick-prompt" type="button" data-prompt="${escapeHtml(prompt)}">${escapeHtml(prompt)}</button>`).join("");
    const launcherLabel = assistant.launcherLabel || `Ask ${assistantName}`;
    const season = currentSeason();
    const baseImage = assistant.image || "EDIT_HERE/media/tyla.png";
    const seasonImage = (assistant.seasonalImages || {})[season] || baseImage;
    root.dataset.season = season;
    root.dataset.baseImage = resolveSiteAsset(baseImage);
    ensureSeasonStyles();
    root.innerHTML = `
      <div class="hf-bubble" role="status" aria-live="polite"></div>
      <div class="hf-stage" aria-hidden="true">
        ${seasonParticles(season)}
        <div class="hf-ground"></div>
        <div class="hf-mascot-shell">
          <img class="hf-mascot" src="${escapeHtml(resolveSiteAsset(seasonImage))}" alt="">
          <div class="hf-blush"></div>
          <div class="hf-wave-lines"><i></i><i></i><i></i></div>
          <div class="hf-effects"><span class="hf-fx">♥</span><span class="hf-fx">?</span><span class="hf-fx">✦</span></div>
        </div>
      </div>
      ${assistant.seasonSwitcher === true ? seasonSwitch(season) : ""}
      <button class="hf-mascot-toggle" type="button" aria-label="Hide ${escapeHtml(assistantName)} mascot" title="Hide ${escapeHtml(assistantName)} mascot">−</button>
      <button class="hf-chat-launcher" type="button" aria-expanded="false" aria-controls="hf-chat-panel"><span aria-hidden="true">✦</span> ${escapeHtml(launcherLabel)}</button>
      <section class="hf-chat-panel" id="hf-chat-panel" role="dialog" aria-label="Ask ${escapeHtml(assistantName)}" aria-hidden="true">
        <div class="hf-chat-head"><div><strong>${escapeHtml(assistantName)}</strong><span>${escapeHtml(assistant.subtitle || "Portfolio assistant")}</span></div><button class="hf-chat-close" type="button" aria-label="Close assistant chat">×</button></div>
        <div class="hf-chat-messages" role="log" aria-live="polite" aria-relevant="additions">
          <div class="hf-chat-entry hf-chat-assistant"><p>${escapeHtml(assistant.welcome || "Ask about the portfolio.")}</p></div>
        </div>
        ${quickPrompts ? `<div class="hf-quick-prompts" aria-label="Suggested questions">${quickPrompts}</div>` : ""}
        <form class="hf-chat-form">
          <label class="hf-sr-only" for="hf-chat-input">Question</label>
          <input id="hf-chat-input" name="question" type="text" autocomplete="off" maxlength="500" placeholder="${escapeHtml(assistant.inputPlaceholder || "Ask a question...")}">
          <button type="submit">Send</button>
        </form>
      </section>`;
    document.body.appendChild(root);
    return root;
  }

  function start() {
    if (!document.body || document.getElementById("hf-assistant")) return;

    const root = buildAssistant();
    const bubble = root.querySelector(".hf-bubble");
    const stage = root.querySelector(".hf-stage");
    const mascotToggle = root.querySelector(".hf-mascot-toggle");
    const launcher = root.querySelector(".hf-chat-launcher");
    const panel = root.querySelector(".hf-chat-panel");
    const closeButton = root.querySelector(".hf-chat-close");
    const form = root.querySelector(".hf-chat-form");
    const input = root.querySelector("#hf-chat-input");
    const submit = form.querySelector("button[type='submit']");
    const messages = root.querySelector(".hf-chat-messages");
    const mascotImage = root.querySelector(".hf-mascot");
    mascotImage?.addEventListener("error", function onMascotError() {
      // Seasonal outfit missing? Fall back to the original Tyla before giving up.
      if (root.dataset.baseImage && mascotImage.src !== root.dataset.baseImage) {
        mascotImage.src = root.dataset.baseImage;
        return;
      }
      mascotImage.removeEventListener("error", onMascotError);
      root.classList.add("hf-image-missing");
      mascotImage.hidden = true;
    });
    // Warm the cache for the other outfits once the user shows interest in the switch.
    const seasonSwitchEl = root.querySelector(".hf-season-switch");
    const preloadSeasons = () => {
      Object.values(assistant.seasonalImages || {}).forEach((src) => { const img = new Image(); img.src = resolveSiteAsset(src); });
    };
    seasonSwitchEl?.addEventListener("pointerenter", preloadSeasons, { once: true });
    seasonSwitchEl?.addEventListener("focusin", preloadSeasons, { once: true });
    root.querySelectorAll(".hf-season-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const next = button.dataset.season;
        if (!SEASONS.includes(next) || root.dataset.season === next) return;
        root.dataset.season = next;
        root.querySelectorAll(".hf-season-btn").forEach((other) => other.setAttribute("aria-checked", String(other === button)));
        const nextImage = (assistant.seasonalImages || {})[next] || assistant.image || "EDIT_HERE/media/tyla.png";
        if (mascotImage) {
          // Swap only once the new outfit is decoded, so Tyla never flickers or lags a season behind.
          const url = resolveSiteAsset(nextImage);
          const loader = new Image();
          loader.src = url;
          const swap = () => { if (root.dataset.season !== next) return; mascotImage.hidden = false; root.classList.remove("hf-image-missing"); mascotImage.src = url; };
          (loader.decode ? loader.decode() : Promise.resolve()).then(swap, swap);
        }
        const layer = root.querySelector(".hf-season");
        if (layer) layer.outerHTML = seasonParticles(next);
        root.classList.remove("hf-season-pop");
        void root.offsetWidth;
        root.classList.add("hf-season-pop");
        setTimeout(() => root.classList.remove("hf-season-pop"), 520);
      });
    });
    const storedHidden = read(localStore, storage.hidden);
    const mobileDetailPage = window.matchMedia?.("(max-width: 620px)").matches && !document.getElementById("profileHeadline");
    let hidden = storedHidden === "1" || (storedHidden == null && mobileDetailPage);
    let leadershipCommented = read(sessionStore, storage.leadership) === "1";
    let experienceCommented = read(sessionStore, storage.experience) === "1";
    let lastAwardNode = document.querySelector(".award-orbit-node.active");
    let awardEmotion = 0;
    let conversationHistory = [];

    // Mobile: keep the chat panel inside the visible area when the on-screen keyboard opens.
    const touchDevice = window.matchMedia?.("(pointer: coarse)").matches;
    const viewport = window.visualViewport;
    const fitToViewport = () => {
      if (!viewport) return;
      const keyboard = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
      root.style.setProperty("--hf-vvh", `${Math.round(viewport.height)}px`);
      root.style.setProperty("--hf-kb", `${Math.round(keyboard)}px`);
      if (root.classList.contains("hf-chat-open")) messages.scrollTop = messages.scrollHeight;
    };
    if (viewport) {
      viewport.addEventListener("resize", fitToViewport);
      viewport.addEventListener("scroll", fitToViewport);
      fitToViewport();
    }

    function setPanel(open) {
      root.classList.toggle("hf-chat-open", open);
      panel.setAttribute("aria-hidden", String(!open));
      if ("inert" in panel) panel.inert = !open;
      launcher.setAttribute("aria-expanded", String(open));
      fitToViewport();
      if (open) {
        hideBubble();
        // On phones, wait for a tap on the input so the keyboard doesn't cover the chat right away.
        if (!touchDevice) setTimeout(() => input.focus(), 40);
      } else launcher.focus({ preventScroll: true });
    }

    // When Tyla is minimized, the + button sits just left of "Ask Tyla", wherever the page places that button.
    const measureLauncher = () => {
      const gap = 6;
      const left = launcher.getBoundingClientRect().left - root.getBoundingClientRect().left;
      root.style.setProperty("--hf-plus-left", `${Math.round(left - mascotToggle.offsetWidth - gap)}px`);
    };
    window.addEventListener("resize", measureLauncher, { passive: true });
    window.addEventListener("load", measureLauncher, { once: true });
    document.fonts?.ready?.then(measureLauncher);

    function setMascotHidden(nextHidden, persist = true) {
      hidden = nextHidden;
      root.classList.toggle("hf-mascot-hidden", hidden);
      measureLauncher();
      stage.setAttribute("aria-hidden", "true");
      mascotToggle.textContent = hidden ? "+" : "−";
      const label = hidden ? `Show ${assistantName} mascot` : `Hide ${assistantName} mascot`;
      mascotToggle.setAttribute("aria-label", label);
      mascotToggle.setAttribute("title", label);
      if (persist) write(localStore, storage.hidden, hidden ? "1" : "0");
      if (hidden) hideBubble();
    }

    function hideBubble() {
      clearTimeout(bubbleTimer);
      bubble.classList.remove("hf-show");
    }

    function showBubble(message, duration = 2600) {
      if (hidden || !message || root.classList.contains("hf-chat-open")) return;
      clearTimeout(bubbleTimer);
      bubble.textContent = message;
      bubble.classList.add("hf-show");
      bubbleTimer = setTimeout(hideBubble, duration);
    }

    function animate(emotion, message, duration) {
      if (hidden) return;
      clearTimeout(animationTimer);
      emotionClasses.forEach((name) => root.classList.remove(name));
      void root.offsetWidth;
      if (emotion) root.classList.add(`hf-${emotion}`);
      if (message) showBubble(message, duration);
      animationTimer = setTimeout(() => emotionClasses.forEach((name) => root.classList.remove(name)), 1500);
    }

    function addMessage(role, response) {
      const entry = document.createElement("div");
      entry.className = `hf-chat-entry hf-chat-${role}`;
      const paragraph = document.createElement("p");
      paragraph.textContent = response.answer || "";
      entry.appendChild(paragraph);
      const links = Array.isArray(response.links) ? response.links : [];
      if (links.length) {
        const linkGroup = document.createElement("div");
        linkGroup.className = "hf-chat-links";
        links.forEach((item) => {
          const href = safeUrl(typeof item === "string" ? item : item.url || item.href);
          if (!href) return;
          const link = document.createElement("a");
          link.href = href;
          link.textContent = typeof item === "string" ? "Open link" : item.label || item.title || "Open link";
          if (/^https?:/i.test(href)) {
            link.target = "_blank";
            link.rel = "noopener noreferrer";
          }
          linkGroup.appendChild(link);
        });
        if (linkGroup.children.length) entry.appendChild(linkGroup);
      }
      messages.appendChild(entry);
      if (role === "assistant") {
        requestAnimationFrame(() => {
          const messageTop = entry.getBoundingClientRect().top - messages.getBoundingClientRect().top + messages.scrollTop;
          messages.scrollTop = Math.max(0, messageTop - 8);
        });
      } else {
        messages.scrollTop = messages.scrollHeight;
      }
      return entry;
    }

    function linkDirectory() {
      const contacts = (portfolio.contacts || []).map((contact) => ({
        label: contact.label || contact.type,
        type: contact.type,
        url: contactHref(contact),
        keywords: [contact.type, contact.label, contact.display].filter(Boolean).join(" ").toLowerCase()
      }));
      if (portfolio.config?.resume && portfolio.config?.resumeReady !== false) contacts.push({ label: "Resume", type: "resume", url: portfolio.config.resume, keywords: "resume cv curriculum vitae" });
      return contacts;
    }

    function smallTalk(question) {
      const cleaned = String(question || "")
        .toLowerCase()
        .replace(/[!?.]+$/g, "")
        .replace(/'/g, "")
        .replace(/[^a-z ]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      if (!cleaned) return null;
      const pick = (list) => list[Math.floor(Math.random() * list.length)];

      if (/^(hi|hello|hey|hiya|yo|sup|howdy|good ?(morning|afternoon|evening|day))( there| again| tyla)?$/.test(cleaned)) {
        return {
          answer: pick([
            `Hi! I'm ${assistantName}. Ask me anything about Subha's experience, projects, or skills.`,
            "Hey there! Happy to chat, what would you like to know about Subha?",
            `Hello! I'm ${assistantName}, Subha's portfolio guide. What are you curious about?`
          ]),
          emotion: "wave"
        };
      }
      if (/^(how are you( doing)?|hows it going|whats up|how you doing|how is it going)( tyla)?$/.test(cleaned)) {
        return {
          answer: pick([
            "I'm doing great, thanks for asking! Ready whenever you want to talk about Subha.",
            "Doing well! What can I help you find out today?",
            "All good here! Ask away whenever you're ready."
          ]),
          emotion: "happy"
        };
      }
      if (/^(what are you (doing|up to)|what have you been up to|whats new)( tyla)?$/.test(cleaned)) {
        return {
          answer: pick([
            "Just hanging out, ready to chat about Subha whenever you like!",
            "Waiting here for a good question about Subha's work!",
            "Not much, just keeping an eye out for interesting questions about Subha."
          ]),
          emotion: "happy"
        };
      }
      if (/^(thanks|thank you|thx|thanks a lot|thank you so much|appreciate it|appreciated)( tyla)?$/.test(cleaned)) {
        return {
          answer: pick([
            "You're welcome! Let me know if there's anything else you'd like to explore.",
            "Anytime! Happy to help with more questions.",
            "Glad that helped! Ask away if you have more."
          ]),
          emotion: "happy"
        };
      }
      if (/^(bye|goodbye|see you|see ya|later|talk later|catch you later|good night)$/.test(cleaned)) {
        return {
          answer: pick([
            "Bye for now! Come back anytime you want to know more about Subha.",
            "See you! Feel free to reach out again anytime.",
            "Take care! I'll be here if you have more questions."
          ]),
          emotion: "wave"
        };
      }
      if (/^(nice to meet you|good to meet you|pleasure to meet you)$/.test(cleaned)) {
        return {
          answer: pick([
            "Nice to meet you too! What would you like to know about Subha?",
            "Likewise! Ask me anything about Subha's background."
          ]),
          emotion: "blushing"
        };
      }
      return null;
    }

    function findLinkIntent(question) {
      const normalized = question.toLowerCase();
      const directory = linkDirectory();
      const explicit = /\b(open|visit|go to|take me to|redirect|launch)\b/i.test(question);
      if (/\b(social|socials|social profile|social profiles|contact links|profiles)\b/i.test(question)) {
        return { answer: "Here are Subha's social profiles.", links: directory.filter((item) => ["linkedin", "github", "handshake", "website"].includes(item.type)) };
      }
      const contactVerbs = "call|phone|ring|chat|talk|speak|connect|message|text|email|reach|contact|get in touch|get a hold of";
      const asksToContact = new RegExp(`\\b(can|could|may|how (?:can|do)) i\\b[^?.!]*\\b(${contactVerbs})\\b[^?.!]*\\b(her|subha)\\b`, "i").test(question)
        || new RegExp(`\\b(${contactVerbs})\\s+(her|subha)\\b`, "i").test(question);
      if (asksToContact) {
        const wantsCall = /\b(call|phone|ring)\b/i.test(question);
        const phone = directory.find((item) => item.type === "phone");
        if (wantsCall && phone) return { answer: "Yes, here's Subha's phone number.", links: [phone] };
        const links = ["email", "linkedin"].map((type) => directory.find((item) => item.type === type)).filter(Boolean);
        return { answer: "You can reach Subha by email or LinkedIn.", links };
      }
      const match = directory.find((item) => item.keywords.split(/\s+/).some((keyword) => keyword.length > 2 && normalized.includes(keyword)));
      if (!match) return null;
      const asksForProfile = /\b(link|profile|contact|email|phone|resume|cv|linkedin|handshake|github profile)\b/i.test(question);
      if (!explicit && !asksForProfile) return null;
      return { answer: explicit ? `Here is ${match.label}.` : `Here is Subha's ${match.label}.`, links: [match] };
    }

    function structuredLookup(question) {
      if (/\b(who(?:'s| is) tyla|what(?:'s| is) tyla|who are you|what are you(?!\s*(doing|up to|planning))|tell me about (?:tyla|yourself|you\b)|tiger\s*\+?\s*koala|tiger.*koala)\b/i.test(question)) {
        return { answer: assistant.identity || "I'm Tyla, a tiger + koala inspired character Subha designed herself, here to help you learn about her experience, skills, and projects." };
      }
      if (/\b(tech|technology|stack|built with|tools used for this site|how.*portfolio.*built)\b/i.test(question)) {
        return { answer: `This portfolio uses ${(assistant.technology || []).join("; ")}. The AI path retrieves only relevant portfolio sections and falls back to local evidence-based answers when the endpoint is unavailable.` };
      }
      if (/\b(ai|artificial intelligence|llm|rag|generative ai|gen ai)\b.*\b(experience|background|work|built|done)\b|\b(experience|background|worked)\b.*\b(ai|artificial intelligence|llm|rag|generative ai|gen ai)\b/i.test(question)) {
        const context = assistant.skillContext || {};
        return {
          answer: [
            "Subha's clearest AI work is this portfolio itself: she designed and built Tyla, the assistant you're talking to, as a working RAG system.",
            context["RAG Pipelines"] ? "It retrieves only the most relevant portfolio sections for each question and passes just that evidence to the model." : "",
            context["LLM API Integration"] || ""
          ].filter(Boolean).join(" "),
          links: [{ label: "View skills", url: "index.html#skills" }]
        };
      }
      if (/\b(certification|certifications|certified|certificate)\b/i.test(question)) {
        const items = (portfolio.certifications || []).slice().sort((a, b) => (Number(a.displayOrder) || 9999) - (Number(b.displayOrder) || 9999));
        return {
          answer: `Subha has completed ${items.filter((item) => !/progress/i.test(item.status || "")).map((item) => `${item.name} (${item.desc})`).join("; ")}. ${items.filter((item) => /progress/i.test(item.status || "")).map((item) => `${item.name} is in progress`).join(" ")}`.trim(),
          links: [{ label: "View certifications", url: "index.html#certifications" }]
        };
      }
      if (/\b(education|degree|university|college|gpa|drexel)\b/i.test(question)) {
        const items = portfolio.education || [];
        return {
          answer: items.length ? `Subha completed ${(items[0].lines || [])[0]} at ${items[0].school} with a 4.0 GPA, after earning ${(items[1]?.lines || [])[0] || "a Computer Science degree"} at ${items[1]?.school || "Rajalakshmi Engineering College"}.` : "Subha's education is listed in the Education section.",
          links: [{ label: "View education", url: "index.html#education" }]
        };
      }
      if (/\b(skills|skill set|technical strengths|tools does she use|core tools)\b/i.test(question)) {
        return { answer: `Subha's skill areas are ${(portfolio.skills || []).map((group) => group.title).join(", ")}. Ask about a specific tool and I will distinguish demonstrated evidence from a listed skill.`, links: [{ label: "View skills", url: "index.html#skills" }] };
      }
      // Current role is private (privacy.hideCurrentRole): decline instead of presenting a past role as current.
      const currentRoleHidden = portfolio.privacy?.hideCurrentRole !== false;
      if (currentRoleHidden && /\b(current(ly)?\s+(role|job|position|title|employer|company|work|working|employed|doing)|present\s+(role|job|position|employer|company)|where\s+(does|is|do)\s+(she|subha|you)\s+(currently\s+)?(work|working|employed)|who\s+(does|is)\s+(she|subha)\s+(currently\s+)?(work|working)\s+for|(is|does)\s+(she|subha)\s+(currently\s+|still\s+)?(employed|working|work)|work(s|ing)?\s+(now|right now|today|at the moment|these days)|what\s+(does|is)\s+(she|subha)\s+(do|doing)\s+(now|right now|today|these days|at the moment)|latest\s+(role|job|position|employer)|most recent\s+(role|job|position|employer))\b/i.test(question)) {
        return {
          answer: portfolio.privacy?.hiddenRoleAnswer || "Subha's current role isn't shared on this portfolio yet.",
          links: [{ label: "View experience", url: "index.html#experience" }]
        };
      }
      const mentionsCompany = (portfolio.experience?.fullTime || []).some((item) => {
        const firstWord = String(item.company || "").toLowerCase().split(/\s+/)[0];
        return firstWord && question.toLowerCase().includes(firstWord);
      });
      if (mentionsCompany || /\b(experience|work history|worked at|career|current role|current job|currently|job)\b/i.test(question)) {
        const jobs = portfolio.experience?.fullTime || [];
        const lowerQuestion = question.toLowerCase();
        const named = jobs.find((item) => lowerQuestion.includes(String(item.company || "").toLowerCase().split(/\s+/)[0]));
        const describe = (item) => `${(item.meta || "").split(" · ")[0]} at ${item.company} (${[item.dates, item.location].filter(Boolean).join(", ")})`;
        const links = [{ label: "View experience", url: "index.html#experience" }];
        if (named) {
          return { answer: `Subha worked as ${describe(named)}. ${named.summary || ""}`.trim(), links };
        }
        if (!currentRoleHidden && /\b(current role|current job|currently|now)\b/i.test(question) && jobs[0]) {
          return { answer: `Subha is currently ${describe(jobs[0])}. ${jobs[0].summary || ""}`.trim(), links };
        }
        const summary = jobs.map(describe).join("; ");
        return { answer: summary ? `Subha's full-time experience: ${summary}. Ask about any of these roles for details.` : "Subha's experience is summarized in the Experience section.", links };
      }
      return null;
    }

    function localKnowledge(question) {
      const normalized = question.toLowerCase();
      const tokens = normalized.match(/[a-z0-9+#.-]{2,}/g) || [];
      const projectUrl = (item) => item.page || (item.slug ? `project.html?id=${encodeURIComponent(item.slug)}` : "index.html#projects");
      const projectLinks = (items) => items.filter(Boolean).map((item) => ({ label: `View ${item.name}`, url: projectUrl(item) }));
      const naturalList = (items) => {
        const values = items.filter(Boolean);
        if (values.length < 2) return values[0] || "";
        if (values.length === 2) return `${values[0]} and ${values[1]}`;
        return `${values.slice(0, -1).join(", ")}, and ${values.at(-1)}`;
      };
      const findProjects = (slugs) => slugs.map((slug) => (portfolio.projects || []).find((item) => item.slug === slug)).filter(Boolean);
      const roleFitResponse = (role, slugs) => {
        const projects = findProjects(slugs);
        const fit = assistant.roleFit?.[role] || "Subha's portfolio includes relevant experience and project evidence for this role.";
        const evidence = projects.length ? ` Relevant project evidence includes ${naturalList(projects.map((item) => item.name))}.` : "";
        return { answer: `${fit}${evidence}`, links: projectLinks(projects) };
      };

      const structured = structuredLookup(question);
      if (structured) return structured;

      if (/\b(why (?:should|would).*(?:interview|hire)|why subha|recruiter|candidate|tell me about subha|who is subha|top strengths|strong candidate)\b/i.test(question)) {
        return {
          answer: assistant.recruiterAnswer || assistant.recruiterSummary || "Subha's portfolio highlights analytics, systems, automation, and cross-functional delivery experience.",
          links: [
            { label: "View experience", url: "index.html#experience" },
            { label: "View selected projects", url: "index.html#projects" }
          ]
        };
      }

      if (/\b(data analyst|analytics role|business intelligence|bi role|dashboard role)\b/i.test(question)) {
        return roleFitResponse("Data Analyst", ["heart-disease-risk-prediction", "smart-deal-tracker", "security-incident-risk-prediction"]);
      }
      if (/\b(business systems analyst|systems analyst|business analyst|requirements role|process analysis)\b/i.test(question)) {
        return roleFitResponse("Business Systems Analyst", ["dragonfound", "spendwise-recommendation-engine"]);
      }
      if (/\b(ai role|artificial intelligence|machine learning role|automation role|ai-enabled|llm role)\b/i.test(question)) {
        return roleFitResponse("AI & Automation", ["security-incident-risk-prediction", "heart-disease-risk-prediction", "spendwise-recommendation-engine"]);
      }

      const skillGroups = portfolio.skills || [];
      const normalizeSkill = (value) => String(value || "").toLowerCase().replace(/[^a-z0-9+#]+/g, "");
      const compactQuestion = normalizeSkill(question);
      const skillAliases = {
        powerbi: "Power BI", microsoftpowerbi: "Power BI", sql: "SQL", tableau: "Tableau", python: "Python",
        qlik: "Qlik", qliksense: "Qlik", qlikview: "Qlik", snowflake: "Snowflake", athena: "AWS Athena",
        sagemaker: "SageMaker", ibmi: "IBM i", as400: "IBM i", amazons3: "Amazon S3", awss3: "Amazon S3",
        pyspark: "PySpark", spark: "PySpark", excel: "Excel", pega: "Pega 8.X", azureboards: "Azure Boards",
        azuredevops: "Azure DevOps", azure: "Azure DevOps", aws: "AWS", docker: "Docker", jira: "Jira",
        uml: "UML", reactnative: "React Native", react: "React", restapi: "REST APIs", restapis: "REST APIs",
        rag: "RAG Pipelines", retrievalaugmentedgeneration: "RAG Pipelines", vectorsearch: "Vector Search",
        githubcopilot: "GitHub Copilot", microsoftcopilot: "Microsoft Copilot", llmapi: "LLM API Integration"
      };
      const allSkills = skillGroups.flatMap((group) => (group.items || []).map((item) => ({ group: group.title, label: item.label })));
      let skill = allSkills.find((item) => compactQuestion.includes(normalizeSkill(item.label)));
      if (!skill) {
        const alias = Object.keys(skillAliases).find((key) => compactQuestion.includes(key));
        if (alias) skill = allSkills.find((item) => item.label === skillAliases[alias]) || { group: "Skills", label: skillAliases[alias] };
      }
      const transferKey = !skill ? Object.keys(TRANSFERABLE_SKILLS).sort((a, b) => b.length - a.length).find((key) => compactQuestion.includes(key)) : null;
      const asksAboutSkill = Boolean(skill) || Boolean(transferKey)
        || /\b(know|knows|use|uses|used|worked|experience|familiar|skill|skills|proficient|comfortable)\b/i.test(question);
      if (skill && asksAboutSkill) {
        const customEntry = Object.entries(assistant.skillContext || {}).find(([name]) => normalizeSkill(name) === normalizeSkill(skill.label));
        if (customEntry?.[1]) {
          const relatedProjects = (portfolio.projects || []).filter((item) => {
            const text = [item.name, item.category, item.summary, ...(item.highlights || []), ...(item.tools || [])].filter(Boolean).join(" ").toLowerCase();
            return skill.label.toLowerCase().split(/\s+|\//).filter((part) => part.length > 2).some((part) => hasWord(text, part));
          }).slice(0, 2);
          return { answer: customEntry[1], links: projectLinks(relatedProjects) };
        }
        const searchParts = skill.label.toLowerCase().split(/\s+|\//).filter((part) => part.length > 2);
        const experience = [...(portfolio.experience?.fullTime || []), ...(portfolio.layout?.showPartTime === false ? [] : portfolio.experience?.partTime || [])].find((item) => {
          const text = [item.company, item.meta, item.dates, item.location, item.title, item.org, item.desc, ...(item.points || []).map((point) => `${point.title} ${point.body}`)].filter(Boolean).join(" ").toLowerCase();
          return searchParts.some((part) => hasWord(text, part));
        });
        if (experience) {
          const role = (experience.meta || experience.title || "a role").split(" · ")[0];
          const org = experience.company || experience.org || "her work";
          return { answer: `Subha demonstrates ${skill.label} in her ${role} at ${org}.`, links: [{ label: "View experience", url: "index.html#experience" }] };
        }
        const project = (portfolio.projects || []).find((item) => {
          const text = [item.name, item.category, item.summary, ...(item.highlights || []), ...(item.tools || [])].filter(Boolean).join(" ").toLowerCase();
          return searchParts.some((part) => hasWord(text, part));
        });
        if (project) {
          return { answer: `Subha demonstrates ${skill.label} in ${project.name}. ${project.summary || "The case study shows how the skill was applied."}`, links: projectLinks([project]) };
        }
        return { answer: `${skill.label} is listed in Subha's ${skill.group} skill set, though the portfolio doesn't share a specific project example for it yet.` };
      } else if (transferKey) {
        const { to, note } = TRANSFERABLE_SKILLS[transferKey];
        const searchParts = to.toLowerCase().split(/\s+|\//).filter((part) => part.length > 2);
        const relatedProject = (portfolio.projects || []).find((item) => {
          const text = [item.name, item.category, item.summary, ...(item.highlights || []), ...(item.tools || [])].filter(Boolean).join(" ").toLowerCase();
          return searchParts.some((part) => hasWord(text, part));
        });
        return {
          answer: `That specific tool isn't listed in Subha's portfolio, but she has hands-on ${to} experience, ${note}, so the underlying skills would likely transfer.`,
          links: relatedProject ? projectLinks([relatedProject]) : [{ label: "View skills", url: "index.html#skills" }]
        };
      }

      if (/\b(project|projects|portfolio work|case study|case studies)\b/i.test(question)) {
        const stop = new Set(["project", "projects", "portfolio", "work", "show", "best", "subha", "skills", "skill", "what", "about", "tell", "case", "study", "studies", "role", "match"]);
        const projectTokens = tokens.filter((token) => !stop.has(token));
        const rankedProjects = (portfolio.projects || []).map((item, index) => {
          const text = [item.name, item.category, item.summary, ...(item.highlights || []), ...(item.tools || [])].filter(Boolean).join(" ").toLowerCase();
          return { item, index, score: projectTokens.reduce((score, token) => score + (hasWord(text, token) ? 1 : 0), 0) };
        }).sort((a, b) => b.score - a.score || a.index - b.index);
        const selected = (projectTokens.length && rankedProjects[0]?.score > 0 ? rankedProjects.filter((row) => row.score > 0) : rankedProjects).slice(0, 3);
        if (selected.length) {
          return {
            answer: `Strong starting points are ${selected.map((row) => `${row.item.name} (${row.item.category})`).join(", ")}. Each case study explains the problem, approach, evidence, and outcome.`,
            links: projectLinks(selected.map((row) => row.item))
          };
        }
      }

      const records = [];
      (portfolio.projects || []).forEach((item) => {
        const detail = [item.name, item.category, item.summary, ...(item.highlights || []), ...(item.tools || [])].filter(Boolean).join(" ");
        records.push({ text: detail, answer: `${item.name} is a ${item.category} project. ${item.summary || ""}`.trim(), links: projectLinks([item]) });
      });
      (portfolio.experience?.fullTime || []).forEach((item) => records.push({ text: `${item.company} ${item.meta} ${item.dates || ""} ${item.location || ""} ${(item.points || []).map((point) => `${point.title} ${point.body}`).join(" ")}`, answer: `${item.company}: ${[(item.meta || "").split(" · ")[0], item.dates, item.location].filter(Boolean).join(", ")}. ${item.summary || (item.points || [])[0]?.body || ""}`.trim(), links: [{ label: "View experience", url: "index.html#experience" }] }));
      (portfolio.layout?.showPartTime === false ? [] : portfolio.experience?.partTime || []).forEach((item) => records.push({ text: `${item.title} ${item.org} ${item.desc}`, answer: `${item.title} at ${item.org}: ${item.desc}`, links: [{ label: "View experience", url: "index.html#experience" }] }));
      (portfolio.skills || []).forEach((group) => records.push({ text: `${group.title} ${(group.items || []).map((item) => item.label).join(" ")}`, answer: `${group.title} includes ${(group.items || []).map((item) => item.label).join(", ")}.`, links: [{ label: "View skills", url: "index.html#skills" }] }));
      (portfolio.awards || []).forEach((item) => records.push({ text: `${item.title} ${item.kicker} ${item.desc}`, answer: `${item.title}: ${item.desc}.`, links: [{ label: "View awards", url: "index.html#awards" }] }));
      (portfolio.personal?.items || []).forEach((item) => records.push({ text: `${item.label} ${item.detail} personal interests outside work hobbies Pogo coffee latte art cinnamon rolls baking nature photography moments`, answer: item.detail, links: [{ label: "View personal interests", url: "index.html#personal" }] }));

      const stop = new Set(["does", "have", "with", "what", "about", "tell", "subha", "she", "her", "the", "and", "for", "from", "this", "that", "know", "used", "use"]);
      const usefulTokens = tokens.filter((token) => !stop.has(token));
      const ranked = records.map((record) => ({ ...record, score: usefulTokens.reduce((score, token) => score + (hasWord(record.text.toLowerCase(), token) ? 1 : 0), 0) }))
        .filter((record) => record.score > 0)
        .sort((a, b) => b.score - a.score);
      if (!ranked.length) return { answer: "That detail isn't published in Subha's portfolio, so I don't want to guess. Happy to help with her experience, projects, skills, education, or contact info instead." };
      return { answer: ranked[0].answer, links: ranked[0].links || [] };
    }

    function normalizeResponse(raw, config) {
      const parsed = typeof config.parseResponse === "function" ? config.parseResponse(raw) : raw;
      if (typeof parsed === "string") return { answer: parsed, links: [] };
      return { answer: parsed?.answer || "I received a response without an answer.", links: Array.isArray(parsed?.links) ? parsed.links : [], action: parsed?.action };
    }

    function approvedActionUrl(value) {
      const url = safeUrl(value);
      if (!url) return "";
      const approved = linkDirectory().map((item) => safeUrl(item.url));
      return approved.includes(url) || new URL(url).origin === window.location.origin ? url : "";
    }

    // Questions about how this portfolio is built or about Subha's AI work end with a link to the source code.
    const SOURCE_REPO_QUESTION = /\b(this|the|your|her)\s+(portfolio|site|website)\b.*\b(built|made|structured?|works?|stack|code|source|tech|technology|architecture)\b|\bhow\s+(is|was|did|does)\b.*\b(portfolio|site|website|tyla)\b.*\b(built|made|structured?|work|works|created)\b|\b(tech\s*stack|built with|architecture|source code|repo|repository|codebase)\b|\btyla\b.*\b(built|made|rag|model|llm|gemini|retrieval|api|works?)\b|\b(rag|llm|gemini|retrieval|generative ai|gen ai|ai project|ai projects|ai experience|ai work|ai background|ai skills)\b|\b(experience|background|worked)\b.*\b(ai|artificial intelligence)\b/i;

    function withSourceRepo(question, response) {
      const repo = portfolio.config?.sourceRepo;
      if (!repo || !response || response.emotion === "blushing" || !SOURCE_REPO_QUESTION.test(question)) return response;
      const links = Array.isArray(response.links) ? response.links : [];
      if (links.some((item) => (item?.url || item?.href || item) === repo)) return response;
      return { ...response, links: [...links, { label: "View the code on GitHub", url: repo }] };
    }

    async function askRag(question, history) {
      const matchQuestion = expandSubhaAlias(question);
      const smallTalkResponse = smallTalk(matchQuestion);
      if (smallTalkResponse) return smallTalkResponse;
      const linkIntent = findLinkIntent(matchQuestion);
      if (linkIntent) return linkIntent;
      const structured = structuredLookup(matchQuestion);
      if (structured) return structured;
      const config = ragConfig();
      if (!config.endpoint) return localKnowledge(matchQuestion);
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), Number(config.timeoutMs) || 18000);
      try {
        const body = typeof config.buildBody === "function" ? await Promise.resolve(config.buildBody(question, history)) : { question, history };
        const response = await fetch(config.endpoint, {
          method: config.method || "POST",
          headers: { "Content-Type": "application/json", ...(config.headers || {}) },
          body: JSON.stringify(body), signal: controller.signal
        });
        if (response.status === 429) {
          const limited = await response.json().catch(() => ({}));
          return { answer: limited.answer || limited.error || "I need a tiny breather! Please ask again in about a minute. 🌿", emotion: "blushing" };
        }
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        const contentType = response.headers.get("content-type") || "";
        const raw = contentType.includes("application/json") ? await response.json() : await response.text();
        const normalized = normalizeResponse(raw, config);
        if (!normalized.answer) throw new Error("The assistant returned an empty answer.");
        const actionUrl = normalized.action?.type === "navigate" ? approvedActionUrl(normalized.action.url) : "";
        if (actionUrl) normalized.navigate = actionUrl;
        return normalized;
      } catch (error) {
        if (config.fallbackToLocal !== false) return localKnowledge(matchQuestion);
        throw error;
      } finally {
        clearTimeout(timer);
      }
    }

    async function submitQuestion(question) {
      if (!question) return;
      const priorHistory = conversationHistory.slice(-6);
      addMessage("user", { answer: question });
      input.value = "";
      input.disabled = true;
      submit.disabled = true;
      panel.setAttribute("aria-busy", "true");
      const thinking = addMessage("assistant", { answer: "Thinking…" });
      try {
        const response = withSourceRepo(question, await askRag(question, priorHistory));
        thinking.remove();
        addMessage("assistant", response);
        conversationHistory = [...conversationHistory, { role: "user", content: question }, { role: "assistant", content: response.answer || "" }].slice(-6);
        if (response.navigate && ragConfig().autoNavigateOnExplicitLinkIntent === true) window.location.assign(response.navigate);
        animate(response.emotion || "curious");
      } catch (error) {
        thinking.querySelector("p").textContent = error?.name === "AbortError" ? "Oops, I got a little lost in thought there. Would you mind asking again? 🙂" : "Hmm, I can't reach my notes right now. Please try again in a moment, and thanks for your patience!";
      } finally {
        input.disabled = false;
        submit.disabled = false;
        panel.setAttribute("aria-busy", "false");
        // On phones, leave the keyboard closed so the answer has the full panel to read in.
        if (!touchDevice) input.focus();
      }
    }

    if ("inert" in panel) panel.inert = true;
    setMascotHidden(hidden, false);
    root.classList.add("hf-ready", "hf-enter");
    setTimeout(() => root.classList.remove("hf-enter"), 1200);

    launcher.addEventListener("click", () => setPanel(!root.classList.contains("hf-chat-open")));
    closeButton.addEventListener("click", () => setPanel(false));
    mascotToggle.addEventListener("click", () => {
      setMascotHidden(!hidden);
      if (!hidden) animate("wave", "Hi again!", 1500);
    });
    form.addEventListener("submit", (event) => { event.preventDefault(); submitQuestion(input.value.trim()); });
    root.querySelectorAll(".hf-quick-prompt").forEach((button) => button.addEventListener("click", () => submitQuestion(button.dataset.prompt || button.textContent.trim())));
    document.addEventListener("keydown", (event) => { if (event.key === "Escape" && root.classList.contains("hf-chat-open")) setPanel(false); });

    // Greeting: every load (and refresh) of the home page; once per tab on other pages.
    // Skipped when Tyla is hidden, or when she has a reaction carried over from the previous page.
    const pending = read(sessionStore, storage.pending);
    const onHomePage = Boolean(document.getElementById("profileHeadline"));
    if (!hidden && !pending && (onHomePage || read(sessionStore, storage.intro) !== "1")) {
      write(sessionStore, storage.intro, "1");
      setTimeout(() => animate("wave", assistant.intro || `Hi! I'm ${assistantName}.`, 3500), 650);
    }

    if (pending) {
      remove(sessionStore, storage.pending);
      let reaction = { emotion: "curious", message: "" };
      try {
        const parsed = JSON.parse(pending);
        if (parsed && typeof parsed === "object") reaction = { emotion: parsed.emotion || "curious", message: parsed.message || "" };
      } catch (_) {
        reaction.emotion = pending;
      }
      setTimeout(() => animate(reaction.emotion, reaction.message, 2400), 800);
    }

    const experienceSection = document.getElementById("experience");
    if (experienceSection && !experienceCommented) {
      let experienceArmed = window.scrollY > 48;
      const showExperienceComment = () => {
        if (experienceCommented || !experienceArmed) return;
        const rect = experienceSection.getBoundingClientRect();
        const reachedSection = rect.top <= window.innerHeight * 0.62 && rect.bottom >= window.innerHeight * 0.24;
        if (!reachedSection) return;
        experienceCommented = true;
        write(sessionStore, storage.experience, "1");
        animate("happy", "Glad you're exploring.", 2100);
        window.removeEventListener("scroll", onExperienceScroll);
      };
      const onExperienceScroll = () => {
        if (window.scrollY > 48) experienceArmed = true;
        showExperienceComment();
      };
      window.addEventListener("scroll", onExperienceScroll, { passive: true });
    }


    document.addEventListener("click", (event) => {
      if (event.target.closest("#leaderNext, #leaderPrev, #leaderDots button, #leadershipCoverflow .leader-card")) {
        if (!leadershipCommented) {
          leadershipCommented = true;
          write(sessionStore, storage.leadership, "1");
          animate("proud", "These experiences helped shape how Subha leads.", 2300);
        } else animate("wave");
        return;
      }
      const awardNode = event.target.closest(".award-orbit-node");
      if (awardNode) {
        if (awardNode !== lastAwardNode) {
          const emotions = ["proud", "happy", "wave"];
          animate(emotions[awardEmotion % emotions.length], "Another highlight from Subha's journey.", 1900);
          awardEmotion += 1;
        }
        lastAwardNode = awardNode;
      }
    });

    const api = {
      happy: (message) => animate("happy", message), curious: (message) => animate("curious", message),
      proud: (message) => animate("proud", message), surprised: (message) => animate("surprised", message),
      blush: (message) => animate("blushing", message, 2600),
      say: (message) => showBubble(message), hideMascot: () => setMascotHidden(true),
      showMascot: () => setMascotHidden(false), openChat: () => setPanel(true), closeChat: () => setPanel(false)
    };
    window.PortfolioAssistant = api;
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
