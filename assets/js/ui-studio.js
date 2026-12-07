(function () {
  "use strict";

  const data = window.PORTFOLIO || {};
  const root = document.documentElement;
  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
  const read = (key) => {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, value); } catch (_) {}
  };

  const interfaceData = data.interface || {};
  const layouts = (interfaceData.layouts || []).map((item) => item.id);
  const fonts = (interfaceData.fonts || []).map((item) => item.id);

  function applyChoice(type, value, persist = true) {
    const valid = type === "layout" ? layouts : fonts;
    const fallback = type === "layout" ? interfaceData.defaultLayout || valid[0] : interfaceData.defaultFont || valid[0];
    const safe = valid.includes(value) ? value : fallback;
    root.dataset[type] = safe;
    if (persist) write(type === "layout" ? "ppLayout" : "ppFont", safe);
    document.querySelectorAll(`[data-${type}-set]`).forEach((button) => {
      const active = button.dataset[`${type}Set`] === safe;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function wireStudioChoices() {
    applyChoice("layout", read("ppLayout"), false);
    applyChoice("font", read("ppFont"), false);
    document.querySelectorAll("[data-layout-set]").forEach((button) => {
      button.addEventListener("click", () => applyChoice("layout", button.dataset.layoutSet));
    });
    document.querySelectorAll("[data-font-set]").forEach((button) => {
      button.addEventListener("click", () => applyChoice("font", button.dataset.fontSet));
    });
  }

  function wireThemeLibrary() {
    const buttons = [...document.querySelectorAll("#paletteStrip .palette-option")];
    const toggle = document.getElementById("themeMoreToggle");
    const status = document.getElementById("themeStatus");
    const limit = 8;
    let expanded = false;

    const themeById = (id) => (data.themes || []).find((theme) => theme.id === id);
    const updateStatus = () => {
      const theme = themeById(root.dataset.accent);
      if (status && theme) status.textContent = `${theme.label} · paired with Tyla`;
    };
    const applyVisibility = () => {
      const active = root.dataset.accent;
      buttons.forEach((button, index) => {
        button.hidden = !expanded && index >= limit && button.dataset.accentSet !== active;
      });
      const hiddenCount = buttons.filter((button) => button.hidden).length;
      if (toggle) {
        toggle.hidden = buttons.length <= limit;
        toggle.textContent = expanded ? "Show fewer color themes" : `Explore ${hiddenCount} more color themes`;
        toggle.setAttribute("aria-expanded", String(expanded));
      }
    };

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        window.setTimeout(() => {
          updateStatus();
          applyVisibility();
        }, 0);
      });
    });
    toggle?.addEventListener("click", () => {
      expanded = !expanded;
      applyVisibility();
      if (!expanded) document.getElementById("appearance")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest" });
    });
    updateStatus();
    applyVisibility();
  }


  function wireBackgroundLibrary() {
    const options = [...document.querySelectorAll("[data-background-set]")];
    const valid = (data.interface?.backgrounds || []).map((item) => item.id);
    const fallback = data.interface?.defaultBackground || valid[0] || "mist";
    const apply = (value, persist = true) => {
      const safe = valid.includes(value) ? value : fallback;
      root.dataset.background = safe;
      options.forEach((button) => {
        const active = button.dataset.backgroundSet === safe;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      if (persist) write("ppBackground", safe);
      document.dispatchEvent(new CustomEvent("portfolio:backgroundchange", { detail: { background: safe } }));
    };
    options.forEach((button) => button.addEventListener("click", () => apply(button.dataset.backgroundSet)));
    apply("hologrid", false);
  }

  function wireObjectLibrary() {
    const options = [...document.querySelectorAll("[data-object-set]")];
    const status = document.getElementById("objectStatus");
    const preview = document.getElementById("objectLivePreview");
    const previewTitle = document.getElementById("objectPreviewTitle");
    const previewDescription = document.getElementById("objectPreviewDescription");
    const parts = [...document.querySelectorAll("#ambientScene [data-object-part]")];
    const items = data.interface?.objects || [];
    const valid = items.map((item) => item.id);
    const fallback = data.interface?.defaultObject || valid[0] || "glass";
    const groups = {
      glass: ["orb", "ring", "cube"],
      neural: ["nodefield"],
      chip: ["chip"],
      helix: ["helix"],
      signals: ["dataflow"],
      crystal: ["crystal"],
      capsules: ["capsules"],
      none: []
    };
    const itemById = (id) => items.find((item) => item.id === id);

    const apply = (value, persist = true) => {
      const safe = valid.includes(value) ? value : fallback;
      const visibleParts = new Set(groups[safe] || groups[fallback] || []);
      root.dataset.object = safe;

      parts.forEach((part) => {
        const visible = visibleParts.has(part.dataset.objectPart);
        part.classList.toggle("is-object-visible", visible);
        part.setAttribute("aria-hidden", "true");
      });

      options.forEach((button) => {
        const active = button.dataset.objectSet === safe;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });

      const selected = itemById(safe);
      if (status && selected) status.textContent = `Selected: ${selected.label}`;
      if (preview) preview.dataset.previewObject = safe;
      if (previewTitle && selected) previewTitle.textContent = selected.label;
      if (previewDescription && selected) previewDescription.textContent = selected.description || "";
      if (persist) write("ppObject", safe);
      document.dispatchEvent(new CustomEvent("portfolio:objectchange", { detail: { object: safe } }));
    };

    options.forEach((button) => {
      button.addEventListener("click", () => apply(button.dataset.objectSet));
    });

    apply("helix", false);
  }

  function wirePersonalSection() {
    const personal = data.personal;
    const panel = document.getElementById("personalPanel");
    const reveal = document.getElementById("personalReveal");
    const gate = document.getElementById("personalGate");
    const revealLabel = reveal?.querySelector("span:first-child");
    const tabs = [...document.querySelectorAll("[data-personal-view]")];
    const viewPanels = [...document.querySelectorAll("[data-personal-panel]")];
    const orbs = [...document.querySelectorAll("[data-personal-item]")];
    const detail = document.getElementById("personalDetail");
    const field = document.getElementById("personalOrbField");
    if (!personal || !panel || !reveal) return;

    let personalReactionShown = false;
    const reactToPersonal = () => {
      if (personalReactionShown) return;
      personalReactionShown = true;
      window.PortfolioAssistant?.blush("You found the little things that make Subha smile.");
    };

    const items = personal.items || [];
    const itemById = (id) => items.find((item) => item.id === id);
    const photosFor = (item) => {
      const list = (Array.isArray(item.images) ? item.images : []).filter((photo) => photo && photo.src);
      return list.length ? list : [{ src: item.image, alt: item.alt || "" }];
    };

    let currentItemId = "";
    const frame = detail?.querySelector(".personal-photo-frame");

    // One photo: a normal picture. Two photos: interlocking jigsaw pieces with a zigzag seam.
    // Clicking a piece expands it to fill the frame; clicking again snaps the puzzle back together.
    const renderPhotos = (photos) => {
      if (!frame) return;
      const shown = photos.slice(0, 2);
      const isPuzzle = shown.length === 2;
      frame.classList.toggle("is-puzzle", isPuzzle);
      frame.removeAttribute("data-focus");
      const pieces = shown.map((photo, index) => {
        const img = document.createElement("img");
        img.className = isPuzzle ? `personal-detail-photo puzzle-piece piece-${index + 1}` : "personal-detail-photo";
        img.src = photo.src;
        img.alt = photo.alt || "";
        img.decoding = "async";
        if (isPuzzle) {
          img.tabIndex = 0;
          img.setAttribute("role", "button");
          img.setAttribute("aria-label", `${photo.alt || "Photo"}. Click to view whole.`);
          const toggle = () => {
            const focused = frame.dataset.focus === String(index + 1);
            if (focused) frame.removeAttribute("data-focus");
            else frame.dataset.focus = String(index + 1);
          };
          img.addEventListener("click", toggle);
          img.addEventListener("keydown", (event) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            toggle();
          });
        }
        return img;
      });
      if (isPuzzle) {
        const hint = document.createElement("figcaption");
        hint.className = "puzzle-hint";
        hint.textContent = "🧩 Tap a piece";
        pieces.push(hint);
      }
      frame.replaceChildren(...pieces);
    };

    const selectItem = (id) => {
      const item = itemById(id);
      if (!item || !detail || id === currentItemId) return;
      currentItemId = id;
      orbs.forEach((orb) => {
        const active = orb.dataset.personalItem === id;
        orb.classList.toggle("active", active);
        orb.setAttribute("aria-pressed", String(active));
      });
      const title = detail.querySelector("h3");
      const copy = detail.querySelector("h3 + p");
      renderPhotos(photosFor(item));
      if (title) title.textContent = item.label;
      if (copy) copy.textContent = item.detail;
    };

    const setView = (view) => {
      const allowed = (personal.views || []).map((item) => item.id);
      const safe = allowed.includes(view) ? view : personal.defaultView || allowed[0];
      tabs.forEach((tab) => {
        const active = tab.dataset.personalView === safe;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      viewPanels.forEach((viewPanel) => {
        viewPanel.hidden = viewPanel.dataset.personalPanel !== safe;
      });
    };

    const openPersonal = (scroll = false) => {
      panel.hidden = false;
      reveal.setAttribute("aria-expanded", "true");
      reveal.setAttribute("aria-checked", "true");
      if (revealLabel) revealLabel.textContent = "Clocked in";
      document.getElementById("personal")?.classList.add("is-open");
      document.body.classList.add("off-clock-mode");
      reactToPersonal();
      if (scroll) document.getElementById("personal")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    };
    const closePersonal = () => {
      panel.hidden = true;
      reveal.setAttribute("aria-expanded", "false");
      reveal.setAttribute("aria-checked", "false");
      if (revealLabel) revealLabel.textContent = "Tap to peek inside";
      document.getElementById("personal")?.classList.remove("is-open");
      document.body.classList.remove("off-clock-mode");
      reveal.focus();
    };

    const togglePersonal = () => panel.hidden ? openPersonal(false) : closePersonal();

    // Draw attention to the switch the first time the section scrolls into view.
    if ("IntersectionObserver" in window) {
      const attentionObserver = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        attentionObserver.disconnect();
        if (!panel.hidden) return;
        reveal.classList.add("offclock-attention");
        setTimeout(() => reveal.classList.remove("offclock-attention"), 3600);
      }, { threshold: 0.6 });
      attentionObserver.observe(reveal);
    }
    reveal.addEventListener("click", togglePersonal);
    gate?.addEventListener("click", (event) => {
      if (event.target.closest("button, a")) return;
      togglePersonal();
    });
    document.querySelectorAll('a[href="#personal"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        openPersonal(true);
      });
    });

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => setView(tab.dataset.personalView));
      tab.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const next = tabs[(index + direction + tabs.length) % tabs.length];
        next.focus();
        setView(next.dataset.personalView);
      });
    });

    orbs.forEach((orb) => {
      orb.addEventListener("click", () => selectItem(orb.dataset.personalItem));
      orb.addEventListener("focus", () => selectItem(orb.dataset.personalItem));
      if (finePointer) orb.addEventListener("pointerenter", () => selectItem(orb.dataset.personalItem));
    });

    selectItem(itemById(personal.defaultItem) ? personal.defaultItem : items[0]?.id);

    if (field && finePointer && !reducedMotion) {
      field.addEventListener("pointermove", (event) => {
        const rect = field.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        orbs.forEach((orb, index) => {
          const depth = 4 + (index % 3) * 3;
          orb.style.setProperty("--drift-x", `${x * depth}px`);
          orb.style.setProperty("--drift-y", `${y * depth}px`);
        });
      });
      field.addEventListener("pointerleave", () => {
        orbs.forEach((orb) => {
          orb.style.setProperty("--drift-x", "0px");
          orb.style.setProperty("--drift-y", "0px");
        });
      });
    }

    // Phones: the bubbles form a swipeable strip (Pogo first) that glides on its own until touched.
    const stripQuery = window.matchMedia?.("(max-width: 720px)");
    const isStrip = () => Boolean(stripQuery?.matches) && field && field.scrollWidth > field.clientWidth + 4;
    const centerOrb = (orb, smooth = true) => {
      if (!field || !orb) return;
      const left = orb.offsetLeft - field.offsetLeft - (field.clientWidth - orb.offsetWidth) / 2;
      field.scrollTo({ left: Math.max(0, left), behavior: smooth && !reducedMotion ? "smooth" : "auto" });
    };
    let autoTimer = 0;
    let autoStopped = false;
    let autoScrolling = false;
    const stopAuto = () => {
      autoStopped = true;
      clearInterval(autoTimer);
      autoTimer = 0;
    };
    const startAuto = () => {
      if (autoTimer || autoStopped || reducedMotion || panel.hidden || !isStrip()) return;
      autoTimer = setInterval(() => {
        if (panel.hidden || !isStrip()) return;
        const index = orbs.findIndex((orb) => orb.dataset.personalItem === currentItemId);
        const next = orbs[(index + 1) % orbs.length];
        autoScrolling = true;
        selectItem(next.dataset.personalItem);
        centerOrb(next);
        setTimeout(() => { autoScrolling = false; }, 700);
      }, 4000);
    };
    if (field) {
      ["touchstart", "pointerdown", "wheel"].forEach((type) => field.addEventListener(type, stopAuto, { passive: true }));
      // When the visitor swipes, pick whichever bubble lands in the middle.
      let swipeTimer;
      field.addEventListener("scroll", () => {
        if (autoScrolling || !isStrip()) return;
        clearTimeout(swipeTimer);
        swipeTimer = setTimeout(() => {
          const middle = field.scrollLeft + field.clientWidth / 2;
          const atEnd = field.scrollLeft >= field.scrollWidth - field.clientWidth - 4;
          // The edge bubbles can't reach the middle, so pin them when the strip is at either end.
          if (field.scrollLeft <= 4 || atEnd) { selectItem((atEnd ? orbs[orbs.length - 1] : orbs[0]).dataset.personalItem); return; }
          let best = orbs[0];
          orbs.forEach((orb) => {
            const center = orb.offsetLeft - field.offsetLeft + orb.offsetWidth / 2;
            const bestCenter = best.offsetLeft - field.offsetLeft + best.offsetWidth / 2;
            if (Math.abs(center - middle) < Math.abs(bestCenter - middle)) best = orb;
          });
          if (best) selectItem(best.dataset.personalItem);
        }, 120);
      }, { passive: true });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) startAuto();
            else { clearInterval(autoTimer); autoTimer = 0; }
          });
        }, { threshold: 0.4 }).observe(field);
      }
    }
    reveal.addEventListener("click", () => {
      if (panel.hidden || !isStrip()) return;
      // Start on Pogo each time the section opens.
      const first = orbs.find((orb) => orb.dataset.personalItem === personal.defaultItem) || orbs[0];
      if (first) { selectItem(first.dataset.personalItem); requestAnimationFrame(() => centerOrb(first, false)); }
      startAuto();
    });

    setView(personal.defaultView);
    if (location.hash === "#personal") openPersonal(false);
  }

  function wireStudioPanel() {
    const panel = document.getElementById("studioPanel");
    const toggle = document.getElementById("studioCollapseToggle");
    if (!panel || !toggle) return;
    let open = true;
    const render = () => {
      panel.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Hide controls" : "Customize design";
    };
    toggle.addEventListener("click", () => {
      open = !open;
      render();
    });
    render();
  }

  function wire() {
    wireStudioChoices();
    wireThemeLibrary();
    wireBackgroundLibrary();
    wireObjectLibrary();
    wirePersonalSection();
    wireStudioPanel();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire, { once: true });
  else wire();
})();
