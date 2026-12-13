const CELL = 72;
const PAD = 36;
const SIZE = 34;
const LIFETIME = 1300;
const AUTO_MS = 900;

const ANIMS: Record<string, string> = {
  'surge-ribbon-hero-lit': 'animate-[surge-ribbon-hero-lit_1.3s_ease-out_forwards]',
  'surge-built-with-lit': 'animate-[surge-built-with-lit_1.3s_ease-out_forwards]',
};

function init(field: HTMLElement) {
  const anim = ANIMS[field.dataset.dotAnim ?? ''] ?? ANIMS['surge-ribbon-hero-lit'];
  let last = '';

  const spawn = (cx: number, cy: number) => {
    const key = `${cx}:${cy}`;
    if (key === last) return;
    last = key;

    const cell = document.createElement('span');
    cell.className = `absolute size-[2.125rem] ${anim} rounded-[0.4375rem] bg-(--color-accent,#ff4f79)`;
    cell.style.left = `${cx * CELL + PAD - SIZE / 2}px`;
    cell.style.top = `${cy * CELL + PAD - SIZE / 2}px`;
    const dot = document.createElement('span');
    dot.className = 'absolute top-1/2 left-1/2 size-[3px] -translate-1/2 rounded-full bg-(--color-on-night,#ffffff)';
    cell.append(dot);
    field.append(cell);
    while (field.children.length > 15) field.firstElementChild?.remove();

    window.setTimeout(() => cell.remove(), LIFETIME);
  };

  field.addEventListener('pointermove', (event) => {
    const rect = field.getBoundingClientRect();
    spawn(Math.round((event.clientX - rect.left - PAD) / CELL), Math.round((event.clientY - rect.top - PAD) / CELL));
  });

  window.setInterval(() => {
    const rect = field.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    const cols = Math.max(1, Math.floor(rect.width / CELL));
    const rows = Math.max(1, Math.floor(rect.height / CELL));
    spawn(Math.floor(Math.random() * cols), Math.floor(Math.random() * rows));
  }, AUTO_MS);
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (const field of document.querySelectorAll<HTMLElement>('[data-dotfield]')) init(field);
}
