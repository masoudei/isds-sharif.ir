const THRESHOLD = 0.55;

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function init(section: HTMLElement) {
  const links = [...section.querySelectorAll<HTMLAnchorElement>('[data-spy-link]')];
  const panels = [...section.querySelectorAll<HTMLElement>('[data-spy-panel]')];
  if (!links.length || links.length !== panels.length) return;

  let current = -1;
  let frame = 0;

  const update = () => {
    frame = 0;
    const line = window.innerHeight * THRESHOLD;
    let active = 0;
    panels.forEach((panel, index) => {
      if (panel.getBoundingClientRect().top <= line) active = index;
    });
    if (active === current) return;
    current = active;
    links.forEach((link, index) => link.setAttribute('aria-current', String(index === active)));
  };

  const onScroll = () => {
    frame ||= requestAnimationFrame(update);
  };

  const go = (event: Event) => {
    const link = event.currentTarget as HTMLAnchorElement;
    const panel = panels[links.indexOf(link)];
    if (!panel) return;
    event.preventDefault();
    const lenis = window.lenis;
    if (lenis) lenis.scrollTo(panel);
    else panel.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', link.hash);
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  links.forEach((link) => link.addEventListener('click', go));
}

for (const spy of document.querySelectorAll<HTMLElement>('[data-spy-link]')) {
  const section = spy.closest<HTMLElement>('[data-section]');
  if (section && !section.dataset.spyReady) {
    section.dataset.spyReady = 'on';
    init(section);
  }
}
