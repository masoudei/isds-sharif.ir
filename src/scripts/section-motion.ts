const ROOT_MARGIN = '0px 0px -12% 0px';

const reduced = () => navigator.webdriver || matchMedia('(prefers-reduced-motion: reduce)').matches;

const progressOf = (el: Element) => {
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight;
  return Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
};

function initSection(section: HTMLElement) {
  const targets = [...section.querySelectorAll<HTMLElement>('[data-enter]')];
  if (!targets.length) return;

  const counters = new Map<string, number>();
  for (const el of targets) {
    const group = el.dataset.stagger;
    if (!group) continue;
    const index = counters.get(group) ?? 0;
    el.style.setProperty('--reveal-index', String(index));
    counters.set(group, index + 1);
  }
  for (const el of targets) el.dataset.enter = 'hidden';

  void section.offsetHeight;
  section.dataset.motion = 'on';

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
        (entry.target as HTMLElement).dataset.enter = 'shown';
        io.unobserve(entry.target);
      }
    },
    { rootMargin: ROOT_MARGIN },
  );
  for (const el of targets) io.observe(el);

  /* Safety sweep: instant jumps, anchor links and reloads leave targets that
     never "cross" the viewport, so IO never reports them. Reveal anything the
     user has effectively already passed. */
  let sweepFrame = 0;
  const sweep = () => {
    sweepFrame = 0;
    for (const el of targets) {
      if (el.dataset.enter !== 'hidden') continue;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.94) el.dataset.enter = 'shown';
    }
  };
  const queueSweep = () => {
    sweepFrame ||= requestAnimationFrame(sweep);
  };
  sweep();
  window.addEventListener('scroll', queueSweep, { passive: true });
  window.addEventListener('resize', queueSweep);

  if (section.querySelector('[data-parallax]')) {
    let frame = 0;
    const update = () => {
      frame = 0;
      section.style.setProperty('--scroll-progress', progressOf(section).toFixed(4));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
  }
}

for (const section of document.querySelectorAll<HTMLElement>('[data-section]')) {
  if (reduced()) continue;
  initSection(section);
}
