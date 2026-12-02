// Full-screen confetti / hearts burst. Call burst() or burst({ x, y }) (0–1 screen coords)
export function burst({ x = 0.5, y = 0.5, count = 110 } = {}) {
  const cv = document.createElement('canvas');
  const dpr = window.devicePixelRatio || 1;
  const W = window.innerWidth, H = window.innerHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  Object.assign(cv.style, { position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 60 });
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
  const colors = ['#9c1a2e', '#c2384f', '#e7cd8a', '#c39a45', '#f3c9cf', '#7d1023'];
  const parts = Array.from({ length: count }, () => {
    const a = Math.random() * Math.PI * 2, v = 4 + Math.random() * 9;
    return {
      x: W * x, y: H * y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 5,
      s: 5 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
      c: colors[(Math.random() * colors.length) | 0], heart: Math.random() < 0.35, life: 1,
    };
  });
  const heart = (s) => {
    ctx.beginPath(); ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(0, 0, -s, 0, -s, s * 0.3); ctx.bezierCurveTo(-s, s * 0.7, 0, s, 0, s * 1.2);
    ctx.bezierCurveTo(0, s, s, s * 0.7, s, s * 0.3); ctx.bezierCurveTo(s, 0, 0, 0, 0, s * 0.3); ctx.fill();
  };
  let frame = 0;
  (function tick() {
    ctx.clearRect(0, 0, W, H);
    parts.forEach((p) => {
      p.vy += 0.22; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life -= 0.006;
      ctx.save(); ctx.globalAlpha = Math.max(0, p.life); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
      if (p.heart) heart(p.s * 0.7); else ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      ctx.restore();
    });
    if (++frame < 200) requestAnimationFrame(tick); else cv.remove();
  })();
}

export const vibrate = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch {} };