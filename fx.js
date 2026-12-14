// Celebration effects shared by the TV and the phones: confetti for a win, a sad face for a loss.
(function () {
  const COLORS = ["#ffc845", "#ff6fb5", "#5ec8ff", "#7bd88f", "#ffffff", "#ff6b5b"];
  const calm = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function confetti(ms = 2600, count = 180) {
    if (calm()) return;
    const c = document.createElement("canvas");
    c.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999";
    document.body.appendChild(c);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = (c.width = innerWidth * dpr), H = (c.height = innerHeight * dpr);
    const g = c.getContext("2d");
    const ps = Array.from({ length: count }, (_, i) => {
      const fromLeft = i % 2 === 0;
      return {
        x: fromLeft ? W * 0.05 : W * 0.95, y: H * 0.75,
        vx: (fromLeft ? 1 : -1) * (6 + Math.random() * 14) * dpr, vy: -(16 + Math.random() * 18) * dpr,
        w: (8 + Math.random() * 10) * dpr, h: (5 + Math.random() * 6) * dpr,
        r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, col: COLORS[i % COLORS.length],
      };
    });
    const t0 = performance.now();
    (function frame(t) {
      const age = t - t0;
      g.clearRect(0, 0, W, H);
      g.globalAlpha = age > ms - 600 ? Math.max(0, (ms - age) / 600) : 1;
      for (const p of ps) {
        p.vy += 0.55 * dpr; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.col; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore();
      }
      if (age < ms) requestAnimationFrame(frame); else c.remove();
    })(t0);
  }

  const FACE = `<svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
    <circle cx="60" cy="60" r="56" fill="#ffc845" stroke="#1b1640" stroke-width="5"/>
    <ellipse cx="41" cy="50" rx="7" ry="9" fill="#1b1640"/><ellipse cx="79" cy="50" rx="7" ry="9" fill="#1b1640"/>
    <path d="M36 90 Q60 68 84 90" fill="none" stroke="#1b1640" stroke-width="7" stroke-linecap="round"/>
    <path d="M80 62 q5 10 0 15 q-5 -5 0 -15z" fill="#5ec8ff"/></svg>`;

  function sad(label) {
    const d = document.createElement("div");
    d.style.cssText = "position:fixed;inset:0;display:grid;place-items:center;pointer-events:none;z-index:9999;background:#0006";
    d.innerHTML = `<div style="display:grid;justify-items:center;gap:12px;transform:scale(.5);opacity:0;transition:transform .35s cubic-bezier(.2,1.6,.4,1),opacity .25s">
      <div style="width:min(40vw,40vh)">${FACE}</div>${label ? `<div class="fxl" style="font:400 clamp(28px,5vw,80px) 'Lilita One',sans-serif;color:#fff;text-shadow:0 4px 0 #0007"></div>` : ""}</div>`;
    if (label) d.querySelector(".fxl").textContent = label;
    document.body.appendChild(d);
    const inner = d.firstElementChild;
    requestAnimationFrame(() => { inner.style.transform = "none"; inner.style.opacity = "1"; });
    setTimeout(() => { d.style.transition = "opacity .4s"; d.style.opacity = "0"; }, 1700);
    setTimeout(() => d.remove(), 2200);
  }

  window.FX = { confetti, sad, FACE };
})();
