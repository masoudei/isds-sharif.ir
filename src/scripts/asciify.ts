const GLYPHS = ' .:-=+*xX#%@';
const COLORS = ['#8ec5ff', '#38bdf8', '#2563eb', '#7c6cff'];

type Point = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  born: number;
  glyph: string;
  color: string;
  size: number;
};

type Ripple = { x: number; y: number; born: number };

function init() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.querySelector<HTMLCanvasElement>('[data-asciify]');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const TRAIL_MS = 900;
  const RIPPLE_MS = 1150;
  const SPACING = 15;
  const MAX_POINTS = 220;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let pointer = { x: 0, y: 0, sx: 0, sy: 0, has: false };
  let points: Point[] = [];
  let ripples: Ripple[] = [];
  let raf = 0;
  let last = performance.now();
  let nextAmbient = 0;

  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    width = innerWidth;
    height = innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const glyphAt = (x: number, y: number, seed = Math.random()) =>
    GLYPHS[Math.max(1, Math.min(GLYPHS.length - 1, Math.floor(seed * GLYPHS.length)))];

  const emit = (x: number, y: number, spread = 1) => {
    if (points.length >= MAX_POINTS) points.shift();
    const angle = Math.random() * Math.PI * 2;
    const drift = (12 + Math.random() * 28) * spread;
    points.push({
      x: Math.round(x / SPACING) * SPACING,
      y: Math.round(y / SPACING) * SPACING,
      vx: Math.cos(angle) * drift,
      vy: Math.sin(angle) * drift,
      born: performance.now(),
      glyph: glyphAt(x, y, 0.25 + Math.random() * 0.75),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: 11 + Math.random() * 4,
    });
  };

  const start = () => {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const frame = (now: number) => {
    raf = 0;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    ctx.clearRect(0, 0, width, height);

    const cutoff = now - TRAIL_MS;
    points = points.filter((p) => p.born > cutoff);
    ripples = ripples.filter((r) => now - r.born < RIPPLE_MS);

    // ambient glyphs so the effect stays alive before the pointer moves
    if (!pointer.has && now > nextAmbient) {
      nextAmbient = now + 120 + Math.random() * 90;
      emit(Math.random() * width, Math.random() * height * 0.9, 0.25);
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (const p of points) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= Math.exp(-dt * 2.2);
      p.vy *= Math.exp(-dt * 2.2);
      const age = Math.min((now - p.born) / TRAIL_MS, 1);
      const alpha = (1 - age) * (1 - age) * 0.7;
      if (alpha < 0.01) continue;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.font = `600 ${p.size}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      ctx.fillText(p.glyph, p.x, p.y);
    }

    for (const r of ripples) {
      const age = (now - r.born) / RIPPLE_MS;
      const radius = 18 + age * 140;
      const alpha = (1 - age) * 0.8;
      const count = 26;
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2 + age;
        const wobble = Math.sin(i * 2.3 + age * 9) * 8;
        const x = r.x + Math.cos(a) * (radius + wobble);
        const y = r.y + Math.sin(a) * (radius + wobble) * 0.72;
        ctx.globalAlpha = alpha * (0.4 + Math.random() * 0.5);
        ctx.fillStyle = COLORS[i % COLORS.length];
        ctx.font = `600 ${10 + Math.random() * 5}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
        ctx.fillText(glyphAt(x, y, Math.random()), x, y);
      }
    }

    ctx.globalAlpha = 1;

    if (points.length || ripples.length || now <= nextAmbient + 300) {
      raf = requestAnimationFrame(frame);
    }
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    const { clientX: x, clientY: y } = event;
    if (!pointer.has) {
      pointer.x = pointer.sx = x;
      pointer.y = pointer.sy = y;
      pointer.has = true;
    }
    const moved = Math.hypot(x - pointer.sx, y - pointer.sy);
    if (moved >= SPACING) {
      emit(x, y, 0.8);
      pointer.sx = x;
      pointer.sy = y;
      pointer.x = x;
      pointer.y = y;
    }
    start();
  };

  const onDown = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    ripples.push({ x: event.clientX, y: event.clientY, born: performance.now() });
    if (ripples.length > 4) ripples.shift();
    start();
  };

  const onLeave = () => {
    pointer.has = false;
  };

  resize();
  addEventListener('resize', resize, { passive: true });
  addEventListener('pointermove', onMove, { passive: true });
  addEventListener('pointerdown', onDown, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) start();
  });

  // keep a slow ambient drift alive after trails fade out
  setInterval(() => {
    if (!document.hidden) start();
  }, 1100);
  start();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
