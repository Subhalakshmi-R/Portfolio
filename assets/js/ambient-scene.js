(function () {
  "use strict";

  const scene = document.getElementById("ambientScene");
  if (!scene) return;

  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let targetScroll = 0;
  let currentScroll = 0;
  let frame = 0;
  let touchTimer = 0;
  // Touch screens: follow the finger faster, and move with each screen scrolled (not the whole
  // page's progress, which barely changes on a long mobile page).
  const touch = window.matchMedia?.("(pointer: coarse)").matches;
  const follow = touch ? 0.24 : 0.1;
  const scrollFollow = touch ? 0.2 : 0.08;

  const normalize = (x, y) => {
    targetX = Math.max(-1, Math.min(1, x / window.innerWidth * 2 - 1));
    targetY = Math.max(-1, Math.min(1, y / window.innerHeight * 2 - 1));
    requestFrame();
  };

  const updateScroll = () => {
    const range = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetScroll = touch ? window.scrollY / Math.max(1, window.innerHeight) : Math.max(0, Math.min(1, window.scrollY / range));
    requestFrame();
  };

  const render = () => {
    frame = 0;
    currentX += (targetX - currentX) * follow;
    currentY += (targetY - currentY) * follow;
    currentScroll += (targetScroll - currentScroll) * scrollFollow;
    // move: a bounded drift; turn: keeps rotating as you scroll
    const move = touch ? Math.sin(currentScroll * 1.3) : currentScroll;
    const turn = touch ? currentScroll * 0.9 : currentScroll;
    scene.style.setProperty("--orb-x", `${(currentX * 16).toFixed(2)}px`);
    scene.style.setProperty("--orb-y", `${(currentY * 12).toFixed(2)}px`);
    scene.style.setProperty("--orb-scroll", `${(move * -24).toFixed(2)}px`);
    scene.style.setProperty("--orb-rot", `${(turn * 32).toFixed(2)}deg`);
    scene.style.setProperty("--ring-x", `${(currentX * -22).toFixed(2)}px`);
    scene.style.setProperty("--ring-y", `${(currentY * 15).toFixed(2)}px`);
    scene.style.setProperty("--ring-scroll", `${(move * -38).toFixed(2)}px`);
    scene.style.setProperty("--ring-rot", `${(18 + turn * 54).toFixed(2)}deg`);
    scene.style.setProperty("--cube-x", `${(currentX * 24).toFixed(2)}px`);
    scene.style.setProperty("--cube-y", `${(currentY * -18).toFixed(2)}px`);
    scene.style.setProperty("--cube-scroll", `${(move * -56).toFixed(2)}px`);
    scene.style.setProperty("--cube-rx", `${(58 + currentY * 9).toFixed(2)}deg`);
    scene.style.setProperty("--cube-ry", `${(-32 + currentX * 12 + turn * 70).toFixed(2)}deg`);
    if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002 || Math.abs(targetScroll - currentScroll) > 0.002) requestFrame();
  };

  const requestFrame = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };

  window.addEventListener("pointermove", (event) => normalize(event.clientX, event.clientY), { passive: true });
  window.addEventListener("touchmove", (event) => {
    const touch = event.touches[0];
    if (!touch) return;
    normalize(touch.clientX, touch.clientY);
    scene.classList.add("is-touched");
    clearTimeout(touchTimer);
    touchTimer = window.setTimeout(() => scene.classList.remove("is-touched"), 320);
  }, { passive: true });
  window.addEventListener("scroll", updateScroll, { passive: true });
  window.addEventListener("resize", updateScroll, { passive: true });
  updateScroll();
})();
