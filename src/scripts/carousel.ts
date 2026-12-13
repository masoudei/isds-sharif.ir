function initCarousel(section: HTMLElement) {
  if (section.dataset.carouselReady) return;
  const track = section.querySelector<HTMLElement>('[data-track]');
  if (!track) return;
  section.dataset.carouselReady = 'true';

  const prev = section.querySelector<HTMLButtonElement>('[data-prev]');
  const next = section.querySelector<HTMLButtonElement>('[data-next]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  const step = () => {
    const first = track.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return first ? first.offsetWidth + gap : track.clientWidth;
  };

  const syncButtons = () => {
    const end = track.scrollWidth - track.clientWidth - 2;
    if (prev) prev.disabled = track.scrollLeft <= 2;
    if (next) next.disabled = track.scrollLeft >= end;
  };

  const page = (direction: number) =>
    track.scrollBy({ left: direction * step(), behavior: reduced.matches ? 'auto' : 'smooth' });

  prev?.addEventListener('click', () => page(-1));
  next?.addEventListener('click', () => page(1));
  track.addEventListener('scroll', syncButtons, { passive: true });
  window.addEventListener('resize', syncButtons);
  syncButtons();

  let startX = 0;
  let startScroll = 0;
  let dragged = false;

  track.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    startX = event.clientX;
    startScroll = track.scrollLeft;
    dragged = false;
    track.setPointerCapture(event.pointerId);
    track.dataset.drag = 'on';
  });

  track.addEventListener('pointermove', (event) => {
    if (track.dataset.drag !== 'on') return;
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 3) dragged = true;
    track.scrollLeft = startScroll - delta;
  });

  const release = (event: PointerEvent) => {
    if (track.dataset.drag !== 'on') return;
    track.releasePointerCapture(event.pointerId);
    const left = track.scrollLeft;
    delete track.dataset.drag;
    track.scrollLeft = left;
    const width = step();
    track.scrollTo({ left: Math.round(left / width) * width, behavior: reduced.matches ? 'auto' : 'smooth' });
  };

  track.addEventListener('pointerup', release);
  track.addEventListener('pointercancel', release);
  track.addEventListener('click', (event) => {
    if (dragged) event.preventDefault();
  });
}

for (const track of document.querySelectorAll<HTMLElement>('[data-track]')) {
  const section = track.closest<HTMLElement>('[data-section]');
  if (section) initCarousel(section);
}
