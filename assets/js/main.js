(function () {
  "use strict";

  const data = window.PORTFOLIO || {};

  // A refresh always starts at the top: drop any #section left in the address by a nav click and
  // stop the browser restoring an old scroll spot (sections are built by JS, so it lands oddly).
  // Arriving from another page with a #section link (e.g. "Back to projects") still jumps there.
  const navEntry = performance.getEntriesByType?.("navigation")?.[0];
  if (navEntry?.type === "reload") {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    toTop();
    window.addEventListener("load", toTop, { once: true });
  }
  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const mobileMenu = document.getElementById("mobileMenu");
  const navLinks = document.getElementById("navLinks");

  if (mobileMenu && navLinks) {
    const setMenu = (open) => {
      navLinks.classList.toggle("open", open);
      mobileMenu.setAttribute("aria-expanded", String(open));
    };
    mobileMenu.setAttribute("aria-expanded", "false");
    mobileMenu.setAttribute("aria-controls", "navLinks");
    mobileMenu.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
    navLinks.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenu(false);
    });
  }

  const sections = [...document.querySelectorAll("section[id]")];
  const navItems = [...document.querySelectorAll(".nav-links a")];
  const updateActiveNav = () => {
    let current = "home";
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= 130) current = section.id;
    });
    navItems.forEach((link) => {
      const active = link.getAttribute("href") === `#${current}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };
  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  const revealTargets = [...document.querySelectorAll(".section")];
  revealTargets.forEach((section) => section.classList.add("section-reveal"));
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((section) => section.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" });
    revealTargets.forEach((section) => revealObserver.observe(section));
  }

  const leaderCards = [...document.querySelectorAll(".leader-card")];
  const leaderDots = document.getElementById("leaderDots");
  let leaderIndex = 0;

  function showLeader(index) {
    if (!leaderCards.length) return;
    leaderIndex = (index + leaderCards.length) % leaderCards.length;
    const left = (leaderIndex - 1 + leaderCards.length) % leaderCards.length;
    const right = (leaderIndex + 1) % leaderCards.length;
    leaderCards.forEach((card, cardIndex) => {
      card.className = "leader-card";
      if (cardIndex === leaderIndex) card.classList.add("is-active");
      else if (cardIndex === left) card.classList.add("is-left");
      else if (cardIndex === right) card.classList.add("is-right");
      else card.classList.add("is-hidden");
      const visible = cardIndex === leaderIndex;
      card.setAttribute("aria-hidden", String(!visible));
      card.querySelectorAll("a, button").forEach((element) => { element.tabIndex = visible ? 0 : -1; });
    });
    document.querySelectorAll(".leader-dot").forEach((dot, dotIndex) => {
      const active = dotIndex === leaderIndex;
      dot.classList.toggle("active", active);
      dot.setAttribute("aria-pressed", String(active));
    });
  }

  if (leaderDots) {
    leaderCards.forEach((_, index) => {
      const button = document.createElement("button");
      button.className = "leader-dot";
      button.type = "button";
      button.setAttribute("aria-label", `Show leadership item ${index + 1}`);
      button.addEventListener("click", () => showLeader(index));
      leaderDots.appendChild(button);
    });
  }
  document.getElementById("leaderNext")?.addEventListener("click", () => showLeader(leaderIndex + 1));
  document.getElementById("leaderPrev")?.addEventListener("click", () => showLeader(leaderIndex - 1));
  showLeader(0);

  // Swipe left/right on the leadership cards (touch, pen, or mouse drag).
  const leaderCoverflow = document.getElementById("leadershipCoverflow");

  // Every leadership card gets the height of the tallest one, so nothing jumps while browsing.
  // (Small screens stack the cards in one grid cell in CSS, which does the same job.)
  const equalizeLeaders = () => {
    if (!leaderCoverflow) return;
    leaderCoverflow.style.removeProperty("--leader-h");
    if (window.matchMedia("(max-width: 1040px)").matches) return;
    const tallest = Math.max(0, ...leaderCards.map((card) => card.scrollHeight));
    if (tallest) leaderCoverflow.style.setProperty("--leader-h", `${Math.ceil(tallest)}px`);
  };
  equalizeLeaders();
  leaderCards.forEach((card) => card.querySelectorAll("img").forEach((img) => { if (!img.complete) img.addEventListener("load", equalizeLeaders, { once: true }); }));
  window.addEventListener("load", equalizeLeaders, { once: true });
  let leaderResizeTimer;
  window.addEventListener("resize", () => { clearTimeout(leaderResizeTimer); leaderResizeTimer = setTimeout(equalizeLeaders, 150); }, { passive: true });

  // Phones: show a swipe hint and give the card a small nudge the first time it comes into view.
  const leaderHint = document.getElementById("leaderSwipeHint");
  if (leaderCoverflow && leaderHint && leaderCards.length > 1) {
    const hideHint = () => leaderHint.classList.add("is-done");
    leaderCoverflow.addEventListener("pointerdown", hideHint, { once: true });
    if (!reducedMotion && "IntersectionObserver" in window && leaderCards[0].animate) {
      const nudgeObserver = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || !window.matchMedia("(max-width: 760px)").matches) return;
        nudgeObserver.disconnect();
        const active = leaderCoverflow.querySelector(".leader-card.is-active");
        active?.animate([{ transform: "translateX(0)" }, { transform: "translateX(-26px)" }, { transform: "translateX(0)" }, { transform: "translateX(-12px)" }, { transform: "translateX(0)" }], { duration: 1100, easing: "ease-in-out", delay: 350 });
      }, { threshold: 0.55 });
      nudgeObserver.observe(leaderCoverflow);
    }
  }
  if (leaderCoverflow && leaderCards.length > 1) {
    let startX = 0;
    let startY = 0;
    let tracking = false;
    leaderCoverflow.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      tracking = true;
      startX = event.clientX;
      startY = event.clientY;
    });
    const finishSwipe = (event) => {
      if (!tracking) return;
      tracking = false;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      showLeader(leaderIndex + (dx < 0 ? 1 : -1));
      // Don't let the end of a drag also count as a click on a card link.
      const swallowClick = (clickEvent) => { clickEvent.preventDefault(); clickEvent.stopPropagation(); };
      leaderCoverflow.addEventListener("click", swallowClick, { capture: true, once: true });
      setTimeout(() => leaderCoverflow.removeEventListener("click", swallowClick, { capture: true }), 0);
    };
    leaderCoverflow.addEventListener("pointerup", finishSwipe);
    leaderCoverflow.addEventListener("pointercancel", () => { tracking = false; });
    leaderCoverflow.addEventListener("dragstart", (event) => event.preventDefault());
  }

  const awardFocus = document.getElementById("awardFocus");
  const awardNodes = [...document.querySelectorAll(".award-orbit-node")];

  function activateAward(node) {
    if (!awardFocus || !node) return;
    awardNodes.forEach((item) => {
      const active = item === node;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    const image = awardFocus.querySelector("img");
    const media = awardFocus.querySelector(".award-focus-media");
    const kicker = awardFocus.querySelector(".award-focus-kicker");
    const title = awardFocus.querySelector("h3");
    const description = awardFocus.querySelector("p");
    const badgeRow = awardFocus.querySelector(".badge-row");
    if (image) {
      image.src = node.dataset.img || image.src;
      image.alt = node.dataset.alt || "Award";
    }
    if (media) media.dataset.name = (node.dataset.img || "award").split("/").pop();
    if (kicker) kicker.textContent = node.dataset.kicker || "";
    if (title) title.textContent = node.dataset.title || "";
    if (description) description.textContent = node.dataset.desc || "";
    if (badgeRow) {
      badgeRow.replaceChildren(...(node.dataset.badges || "").split("|").filter(Boolean).map((text) => {
        const badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = text;
        return badge;
      }));
    }
  }

  awardNodes.forEach((node) => {
    node.addEventListener("click", () => activateAward(node));
    node.addEventListener("focus", () => activateAward(node));
  });

  if (awardFocus && awardNodes.length > 1) {
    let awardStartX = 0;
    let awardStartY = 0;
    let awardTracking = false;
    awardFocus.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse") return;
      awardTracking = true;
      awardStartX = event.clientX;
      awardStartY = event.clientY;
    });
    awardFocus.addEventListener("pointerup", (event) => {
      if (!awardTracking) return;
      awardTracking = false;
      const dx = event.clientX - awardStartX;
      const dy = event.clientY - awardStartY;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      const current = Math.max(0, awardNodes.findIndex((node) => node.classList.contains("active")));
      const next = awardNodes[(current + (dx < 0 ? 1 : -1) + awardNodes.length) % awardNodes.length];
      activateAward(next);
      // Keep the matching chip in view in the strip below.
      const strip = next.parentElement;
      if (strip && strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: next.offsetLeft - strip.offsetLeft - 12, behavior: reducedMotion ? "auto" : "smooth" });
      awardFocus.classList.remove("is-swiped");
      void awardFocus.offsetWidth;
      awardFocus.classList.add("is-swiped");
    });
    awardFocus.addEventListener("pointercancel", () => { awardTracking = false; });
  }

  const responsiveUpdates = [];

  function addDensityControl({ containerId, selector, configKey, moreLabel, fewerLabel }) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const items = [...container.querySelectorAll(selector)];
    if (!items.length) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "density-toggle";
    button.setAttribute("aria-controls", containerId);
    button.setAttribute("aria-expanded", "false");
    container.insertAdjacentElement("afterend", button);
    let expanded = false;

    const apply = () => {
      const limits = data.layout?.[configKey] || {};
      const mobile = window.matchMedia("(max-width: 560px)").matches;
      const limit = Number(mobile ? limits.mobile : limits.desktop) || items.length;
      const collapsible = items.length > limit;
      items.forEach((item, index) => { item.hidden = collapsible && !expanded && index >= limit; });
      button.hidden = !collapsible;
      button.textContent = expanded ? fewerLabel : moreLabel;
      button.setAttribute("aria-expanded", String(expanded));
    };

    button.addEventListener("click", () => {
      expanded = !expanded;
      apply();
      if (!expanded) container.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest" });
    });
    responsiveUpdates.push(apply);
    apply();
  }

  addDensityControl({ containerId: "certStack", selector: ":scope > .cert-stack-card", configKey: "certifications", moreLabel: "Show more certifications", fewerLabel: "Show fewer certifications" });
  addDensityControl({ containerId: "awardNodeGrid", selector: ":scope > .award-orbit-node", configKey: "awards", moreLabel: "Show more recognition", fewerLabel: "Show fewer recognition items" });

  const projectMoreToggle = document.getElementById("projectMoreToggle");
  const projectSlider = document.getElementById("projectSlider");
  const projectSliderTrack = document.getElementById("projectSliderTrack");
  if (projectMoreToggle && projectSlider && projectSliderTrack) {
    const label = projectMoreToggle.querySelector("span");
    const closedText = label ? label.textContent : "";
    const prevBtn = projectSlider.querySelector('[data-slide="-1"]');
    const nextBtn = projectSlider.querySelector('[data-slide="1"]');
    const updateArrows = () => {
      const max = projectSliderTrack.scrollWidth - projectSliderTrack.clientWidth - 2;
      if (prevBtn) prevBtn.disabled = projectSliderTrack.scrollLeft <= 2;
      if (nextBtn) nextBtn.disabled = projectSliderTrack.scrollLeft >= max;
    };
    projectMoreToggle.addEventListener("click", () => {
      const open = projectSlider.hidden;
      projectSlider.hidden = !open;
      projectMoreToggle.setAttribute("aria-expanded", String(open));
      projectMoreToggle.classList.toggle("is-open", open);
      if (label) label.textContent = open ? "Hide more projects" : closedText;
      if (open) {
        projectSliderTrack.scrollLeft = 0;
        requestAnimationFrame(updateArrows);
        // Cards glide in from the right, one after another.
        projectSlider.classList.remove("is-entering", "was-swiped");
        void projectSlider.offsetWidth;
        projectSlider.classList.add("is-entering");
        setTimeout(() => projectSlider.classList.remove("is-entering"), 1100);
        // On touch screens, nudge the row so it's obvious you can swipe left.
        if (!reducedMotion && window.matchMedia?.("(pointer: coarse), (max-width: 760px)").matches) {
          setTimeout(() => {
            if (projectSlider.hidden || projectSliderTrack.scrollLeft > 4) return;
            // Pause scroll-snap during the nudge, otherwise it snaps straight back.
            projectSliderTrack.style.scrollSnapType = "none";
            projectSliderTrack.scrollTo({ left: 72, behavior: "smooth" });
            setTimeout(() => {
              if (projectSliderTrack.scrollLeft <= 80) projectSliderTrack.scrollTo({ left: 0, behavior: "smooth" });
              setTimeout(() => { projectSliderTrack.style.scrollSnapType = ""; }, 520);
            }, 560);
          }, 1000);
        }
      }
    });
    projectSlider.querySelectorAll("[data-slide]").forEach((button) => {
      button.addEventListener("click", () => {
        const step = projectSliderTrack.querySelector(".pj-slide")?.getBoundingClientRect().width || 280;
        projectSliderTrack.scrollBy({ left: Number(button.dataset.slide) * (step + 14), behavior: reducedMotion ? "auto" : "smooth" });
      });
    });
    projectSliderTrack.addEventListener("scroll", updateArrows, { passive: true });
    // Hide the swipe hint once the visitor swipes themselves.
    projectSliderTrack.addEventListener("touchstart", () => projectSlider.classList.add("was-swiped"), { passive: true });
    window.addEventListener("resize", updateArrows);
  }

  function wireDisclosure({ sectionId, toggleId, panelId, contentSelector, closedLabel, openLabel }) {
    const section = document.getElementById(sectionId);
    const toggle = document.getElementById(toggleId);
    const panel = document.getElementById(panelId);
    if (!section || !toggle || !panel) return;
    const hasContent = Boolean(panel.querySelector(contentSelector));
    section.hidden = !hasContent;
    if (!hasContent) return;
    let open = false;
    const label = toggle.querySelector("span:first-child");
    const apply = () => {
      panel.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      section.classList.toggle("is-collapsed", !open);
      if (label) label.textContent = open ? openLabel : closedLabel;
    };
    toggle.addEventListener("click", () => {
      open = !open;
      apply();
    });
    apply();
  }

  wireDisclosure({
    sectionId: "previousFullTimeSection",
    toggleId: "previousFullTimeToggle",
    panelId: "previousFullTimePanel",
    contentSelector: ".previous-role-card",
    closedLabel: "View earlier full-time experience",
    openLabel: "Hide earlier full-time experience"
  });
  wireDisclosure({
    sectionId: "partTimeExperienceSection",
    toggleId: "partTimeToggle",
    panelId: "partTimePanel",
    contentSelector: ".mini-card",
    closedLabel: "View part-time & internship experience",
    openLabel: "Hide part-time & internship experience"
  });

  const skillTabs = [...document.querySelectorAll("[data-skill-tab]")];
  const skillPanels = [...document.querySelectorAll("[data-skill-panel]")];

  function selectSkill(value, moveFocus = false) {
    const selected = String(value);
    skillTabs.forEach((tab) => {
      const active = tab.dataset.skillTab === selected;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && moveFocus) tab.focus();
    });
    skillPanels.forEach((panel) => { panel.hidden = panel.dataset.skillPanel !== selected; });
  }

  skillTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectSkill(tab.dataset.skillTab));
    tab.addEventListener("keydown", (event) => {
      let nextIndex = null;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % skillTabs.length;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + skillTabs.length) % skillTabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = skillTabs.length - 1;
      if (nextIndex === null) return;
      event.preventDefault();
      selectSkill(skillTabs[nextIndex].dataset.skillTab, true);
    });
  });
  if (skillTabs[0]) selectSkill(skillTabs[0].dataset.skillTab);

  // Phones only: skill areas become one swipeable row, with arrows and dots (desktop keeps the tabs).
  const skillTrack = document.getElementById("skillTrack");
  if (skillTrack) {
    const skillPanels = [...skillTrack.querySelectorAll(".skill-panel")];
    const skillDots = [...document.querySelectorAll("[data-skill-dot]")];
    const prevSkill = document.querySelector('[data-skill-step="-1"]');
    const nextSkill = document.querySelector('[data-skill-step="1"]');
    const currentSkill = () => {
      const left = skillTrack.scrollLeft;
      let best = 0;
      skillPanels.forEach((panel, index) => {
        if (Math.abs(panel.offsetLeft - skillTrack.offsetLeft - left) < Math.abs(skillPanels[best].offsetLeft - skillTrack.offsetLeft - left)) best = index;
      });
      return best;
    };
    const goToSkill = (index) => {
      const target = skillPanels[Math.max(0, Math.min(skillPanels.length - 1, index))];
      if (target) skillTrack.scrollTo({ left: target.offsetLeft - skillTrack.offsetLeft, behavior: reducedMotion ? "auto" : "smooth" });
    };
    const syncSkills = () => {
      const active = currentSkill();
      const max = skillTrack.scrollWidth - skillTrack.clientWidth - 2;
      skillDots.forEach((dot, index) => {
        dot.classList.toggle("active", index === active);
        dot.setAttribute("aria-pressed", String(index === active));
      });
      if (prevSkill) prevSkill.disabled = skillTrack.scrollLeft <= 2;
      if (nextSkill) nextSkill.disabled = skillTrack.scrollLeft >= max;
    };
    skillDots.forEach((dot) => dot.addEventListener("click", () => goToSkill(Number(dot.dataset.skillDot))));
    prevSkill?.addEventListener("click", () => goToSkill(currentSkill() - 1));
    nextSkill?.addEventListener("click", () => goToSkill(currentSkill() + 1));
    skillTrack.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      goToSkill(currentSkill() + (event.key === "ArrowRight" ? 1 : -1));
    });
    let skillScrollTimer;
    skillTrack.addEventListener("scroll", () => {
      clearTimeout(skillScrollTimer);
      skillScrollTimer = setTimeout(syncSkills, 60);
    }, { passive: true });
    window.addEventListener("resize", syncSkills, { passive: true });
    syncSkills();
  }

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => responsiveUpdates.forEach((apply) => apply()), 120);
  });

  document.addEventListener("click", (event) => {
    const link = event.target.closest("#projects .pj-tile[data-project-name]");
    if (!link) return;
    const projectName = link.dataset.projectName || "this project";
    window.PortfolioAssistant?.curious(`Let's explore ${projectName}.`);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target === "_blank") return;
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || /^(mailto:|tel:|https?:)/i.test(href)) return;
    event.preventDefault();
    window.setTimeout(() => window.location.assign(link.href), reducedMotion ? 0 : 180);
  });
})();
