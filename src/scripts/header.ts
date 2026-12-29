const DESKTOP = '(min-width: 1024px)';
const PIN_AT = 160;
const DIR_DELTA = 6;

function initHeader(header: HTMLElement) {
  const burger = header.querySelector<HTMLButtonElement>('[data-burger]');
  const drawer = header.querySelector<HTMLElement>('[data-drawer]');
  const scrim = header.querySelector<HTMLElement>('[data-scrim]');
  const closeBtn = header.querySelector<HTMLButtonElement>('[data-drawer-close]');
  const nav = header.querySelector<HTMLElement>('[data-nav]');
  const pop = header.querySelector<HTMLElement>('[data-pop]');
  const triggers = Array.from(header.querySelectorAll<HTMLButtonElement>('[data-trigger]'));
  const panels = Array.from(header.querySelectorAll<HTMLElement>('[data-panel]'));

  let menuOpen = false;
  let leaveTimer = 0;
  let activeKey: string | null = null;

  const setBurgerState = (open: boolean) => {
    if (!burger) return;
    burger.setAttribute('aria-expanded', String(open));
    const label = open ? burger.dataset.labelClose : burger.dataset.labelOpen;
    if (label) burger.setAttribute('aria-label', label);
    const icons = burger.querySelectorAll<HTMLElement>('svg');
    icons[0]?.style.setProperty('opacity', open ? '0' : '1');
    icons[1]?.style.setProperty('opacity', open ? '1' : '0');
  };

  const openDrawer = () => {
    if (!drawer || !scrim || menuOpen) return;
    menuOpen = true;
    drawer.hidden = false;
    scrim.hidden = false;
    requestAnimationFrame(() => {
      drawer.setAttribute('data-open', '');
      scrim.setAttribute('data-open', '');
      closeBtn?.focus();
    });
    burger?.style.setProperty('visibility', 'hidden');
    setBurgerState(true);
    document.documentElement.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    if (!drawer || !scrim || !menuOpen) return;
    const restoreFocus = drawer.contains(document.activeElement);
    menuOpen = false;
    drawer.removeAttribute('data-open');
    scrim.removeAttribute('data-open');
    burger?.style.removeProperty('visibility');
    setBurgerState(false);
    if (restoreFocus) burger?.focus();
    document.documentElement.style.overflow = '';
    window.setTimeout(() => {
      if (menuOpen) return;
      drawer.hidden = true;
      scrim.hidden = true;
    }, 340);
  };

  burger?.addEventListener('click', () => (menuOpen ? closeDrawer() : openDrawer()));
  closeBtn?.addEventListener('click', closeDrawer);
  scrim?.addEventListener('click', closeDrawer);
  drawer?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));

  header.querySelectorAll<HTMLButtonElement>('[data-acc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('aria-controls');
      const panel = id ? drawer?.querySelector<HTMLElement>(`#${id}`) : null;
      const next = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(next));
      if (panel) panel.toggleAttribute('data-open', next);
    });
  });

  const closeNav = () => {
    activeKey = null;
    pop?.removeAttribute('data-open');
    triggers.forEach((t) => t.setAttribute('aria-expanded', 'false'));
    panels.forEach((p) => p.removeAttribute('data-active'));
  };

  const place = (key: string) => {
    const panel = panels.find((p) => p.dataset.panel === key);
    const trigger = triggers.find((t) => t.dataset.trigger === key);
    if (!panel || !trigger || !pop || !nav) return;
    const width = panel.offsetWidth;
    const height = panel.offsetHeight;
    const navRect = nav.getBoundingClientRect();
    const trigRect = trigger.getBoundingClientRect();
    const center = trigRect.left + trigRect.width / 2 - navRect.left;
    const edge = 16;
    const min = edge - navRect.left;
    const max = document.documentElement.clientWidth - edge - navRect.left - width;
    const x = Math.max(min, Math.min(center - width / 2, max));
    pop.style.setProperty('--pop-w', `${width}px`);
    pop.style.setProperty('--pop-h', `${height}px`);
    pop.style.setProperty('--pop-x', `${x}px`);
    pop.style.setProperty('--caret-x', `${center - x}px`);
  };

  const openNav = (key: string) => {
    window.clearTimeout(leaveTimer);
    if (activeKey === key) return;
    activeKey = key;
    triggers.forEach((t) => t.setAttribute('aria-expanded', String(t.dataset.trigger === key)));
    panels.forEach((p) => p.toggleAttribute('data-active', p.dataset.panel === key));
    place(key);
    pop?.setAttribute('data-open', '');
  };

  triggers.forEach((trigger) => {
    const key = trigger.dataset.trigger;
    if (!key) return;
    trigger.addEventListener('click', () => (activeKey === key ? closeNav() : openNav(key)));
    trigger.addEventListener('pointerenter', () => openNav(key));
    trigger.addEventListener('focus', () => openNav(key));
  });

  nav?.addEventListener('pointerleave', () => {
    leaveTimer = window.setTimeout(closeNav, 220);
  });
  nav?.addEventListener('pointerenter', () => window.clearTimeout(leaveTimer));
  document.addEventListener('pointerdown', (event) => {
    if (nav && event.target instanceof Node && !nav.contains(event.target)) closeNav();
  });

  let lastY = window.scrollY;
  let ticking = false;
  const updatePin = () => {
    const y = Math.max(0, window.scrollY);
    if (menuOpen || y < PIN_AT) {
      header.dataset.pin = 'off';
      header.dataset.dir = 'up';
    } else {
      header.dataset.pin = 'on';
      if (Math.abs(y - lastY) > DIR_DELTA) header.dataset.dir = y > lastY ? 'down' : 'up';
    }
    lastY = y;
    ticking = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updatePin);
    },
    { passive: true },
  );
  updatePin();

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (menuOpen) closeDrawer();
    closeNav();
  });

  window.matchMedia(DESKTOP).addEventListener('change', (event) => {
    if (event.matches) closeDrawer();
    else closeNav();
  });
}

const header = document.querySelector<HTMLElement>('.site-header');
if (header) initHeader(header);
