/* ============================================================
   GOTHELLICA — custom cursor (desktop / precise pointer only)
   Small bone dot + trailing ring that expands over interactive
   elements. Disabled on touch devices and under reduced-motion.
   Native cursor is hidden only outside form fields.
   ============================================================ */

export function initCursor() {
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!finePointer || reducedMotion) return;

  document.documentElement.classList.add("has-custom-cursor");

  const dot = document.createElement("div");
  dot.className = "cursor-dot";
  dot.setAttribute("aria-hidden", "true");
  dot.style.transform = "translate(-100px, -100px)";
  const ring = document.createElement("div");
  ring.className = "cursor-ring";
  ring.setAttribute("aria-hidden", "true");
  ring.style.transform = "translate(-100px, -100px)";
  ring.innerHTML = `<span class="cursor-ring-inner"></span>`;
  document.body.append(dot, ring);

  let mx = innerWidth / 2, my = innerHeight / 2;
  let rx = mx, ry = my;
  let rafId = null;
  let lastMove = 0;
  let hoveringText = false;
  let visible = false;

  function frame() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    const settled = Math.abs(mx - rx) < 0.4 && Math.abs(my - ry) < 0.4;
    const idle = performance.now() - lastMove > 900;
    if (!settled || !idle) {
      rafId = requestAnimationFrame(frame);
    } else {
      rafId = null;
    }
  }

  function kick() {
    if (!rafId) rafId = requestAnimationFrame(frame);
  }

  window.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    lastMove = performance.now();
    if (!visible) {
      visible = true;
      rx = mx; ry = my;
      dot.classList.add("is-visible");
      ring.classList.add("is-visible");
    }
    dot.style.transform = `translate(${mx}px, ${my}px)`;
    kick();
  }, { passive: true });

  document.addEventListener("mouseover", (e) => {
    const inField = e.target.closest("input, textarea, select, [contenteditable]");
    hoveringText = Boolean(inField);
    dot.classList.toggle("is-hidden-field", hoveringText);
    ring.classList.toggle("is-hidden-field", hoveringText);
    const interactive = e.target.closest("a, button, [data-cursor], label, summary, .pc-media");
    ring.classList.toggle("is-interactive", Boolean(interactive) && !hoveringText);
  }, { passive: true });

  document.addEventListener("mouseleave", () => {
    visible = false;
    dot.classList.remove("is-visible");
    ring.classList.remove("is-visible");
  });
}
