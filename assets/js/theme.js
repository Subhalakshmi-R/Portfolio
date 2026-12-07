(function () {
  "use strict";

  const root = document.documentElement;
  const modeKey = "ppMode";
  const accentKey = "ppAccent";
  const modes = ["system", "light", "dark"];
  const media = window.matchMedia?.("(prefers-color-scheme: dark)");

  const read = (key) => {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, value); } catch (_) {}
  };
  const resolveMode = (mode) => mode === "light" || mode === "dark" ? mode : media?.matches ? "dark" : "light";
  const availableThemes = () => (window.PORTFOLIO?.themes || []).map((theme) => theme.id).filter(Boolean);

  function updateModeUi(mode) {
    document.querySelectorAll("[data-mode-set]").forEach((button) => {
      const active = button.dataset.modeSet === mode;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-mode-toggle]").forEach((button) => {
      const dark = root.dataset.mode === "dark";
      const label = dark ? "Switch to light mode" : "Switch to dark mode";
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
    });
  }

  function applyMode(mode, persist = true) {
    const safeMode = modes.includes(mode) ? mode : "system";
    root.dataset.mode = resolveMode(safeMode);
    if (persist) write(modeKey, safeMode);
    updateModeUi(safeMode);
  }

  function applyAccent(accent, persist = true) {
    const themes = availableThemes();
    const fallback = window.PORTFOLIO?.config?.defaultAccent || themes[0] || "sage";
    const safeAccent = themes.includes(accent) ? accent : fallback;
    root.dataset.accent = safeAccent;
    if (persist) write(accentKey, safeAccent);
    document.querySelectorAll("[data-accent-set]").forEach((button) => {
      const active = button.dataset.accentSet === safeAccent;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function wire() {
    const savedMode = read(modeKey);
    applyMode(modes.includes(savedMode) ? savedMode : "system", false);
    applyAccent("ocean", false);

    document.querySelectorAll("[data-mode-toggle]").forEach((button) => {
      button.addEventListener("click", () => applyMode(root.dataset.mode === "dark" ? "light" : "dark"));
    });
    document.querySelectorAll("[data-mode-set]").forEach((button) => {
      button.addEventListener("click", () => applyMode(button.dataset.modeSet));
    });
    document.querySelectorAll("[data-accent-set]").forEach((button) => {
      button.addEventListener("click", () => applyAccent(button.dataset.accentSet));
    });
  }

  media?.addEventListener?.("change", () => {
    if ((read(modeKey) || "system") === "system") applyMode("system", false);
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire, { once: true });
  else wire();
})();
