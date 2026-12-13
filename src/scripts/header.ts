const DRAWER_MS = 340;
const DESKTOP = '(min-width: 1024px)';
const PIN_AT = 160;
const DIR_DELTA = 6;
const EDGE = 16;
const HOVER_MS = 70;
const LEAVE_MS = 220;

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function initDrawer(header: HTMLElement) {
  const burger = header.querySelector<HTMLElement>('[data-burger]');
  const drawer = header.querySelector<HTMLElement>('[data-drawer]');
  const scrim = header.querySelector<HTMLElement>('[data-scrim]');
  const label = header.querySelector<HTMLElement>('[data-burger-label]');
  if (!burger || !drawer || !scrim) return;

  const signal = { signal: new AbortController().signal };
  const instant = reduced();
  let timer = 0;

  const setDrawer = (open: boolean) => {
    clearTimeout(timer);
    burger.setAttribute('aria-expanded', String(open));
    if (label) label.textContent = open ? 'بستن منو' : 'باز کردن منو';

    const lenis = window.lenis;
    if (open) lenis?.stop();
    else lenis?.start();

    if (open) {
      const row = header.querySelector('[data-row]')?.getBoundingClientRect().bottom ?? 0;
      drawer.style.setProperty('--drawer-top', `${Math.max(row, 0) + 10}px`);
      drawer.hidden = false;
      scrim.hidden = false;
      void drawer.offsetWidth;
      drawer.setAttribute('data-open', '');
      scrim.setAttribute('data-open', '');
      drawer.querySelector<HTMLElement>('a, button')?.focus();
    } else {
      drawer.removeAttribute('data-open');
      scrim.removeAttribute('data-open');
      timer = window.setTimeout(() => {
        drawer.hidden = true;
        scrim.hidden = true;
      }, instant ? 0 : DRAWER_MS);
      burger.focus();
    }
  };

  burger.addEventListener('click', () => setDrawer(burger.getAttribute('aria-expanded') !== 'true'), signal);
  scrim.addEventListener('click', () => setDrawer(false), signal);

  header.addEventListener(
    'keydown',
    (event) => {
      if (!drawer.hasAttribute('data-open')) return;
      if (event.key === 'Escape') setDrawer(false);
      if (event.key !== 'Tab') return;
      const focusable = [burger, ...drawer.querySelectorAll<HTMLElement>('a, button')].filter(
        (el) => !el.closest('[data-acc-panel]:not([data-open])'),
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    },
    signal,
  );

  matchMedia(DESKTOP).addEventListener(
    'change',
    (event) => {
      if (event.matches && drawer.hasAttribute('data-open')) setDrawer(false);
    },
    signal,
  );

  for (const acc of header.querySelectorAll<HTMLElement>('[data-acc]')) {
    const panel = header.querySelector<HTMLElement>(`#${CSS.escape(acc.getAttribute('aria-controls') ?? '')}`);
    acc.addEventListener(
      'click',
      () => {
        const open = acc.getAttribute('aria-expanded') !== 'true';
        acc.setAttribute('aria-expanded', String(open));
        panel?.toggleAttribute('data-open', open);
      },
      signal,
    );
  }
}

function initPin(header: HTMLElement) {
  let last = window.scrollY;
  let frame = 0;

  const update = () => {
    frame = 0;
    const y = window.scrollY;
    const drawerOpen = header.querySelector('[data-drawer][data-open]') !== null;
    header.dataset.pin = y > PIN_AT ? 'on' : 'off';
    if (drawerOpen || y <= PIN_AT) header.dataset.dir = 'up';
    else if (Math.abs(y - last) > DIR_DELTA) header.dataset.dir = y > last ? 'down' : 'up';
    if (Math.abs(y - last) > DIR_DELTA) last = y;
  };

  const onScroll = () => {
    frame ||= requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initMorphNav(header: HTMLElement) {
  const nav = header.querySelector<HTMLElement>('[data-nav]');
  const pop = header.querySelector<HTMLElement>('[data-pop]');
  if (!nav || !pop) return;

  const signal = { signal: new AbortController().signal };
  const instant = reduced();
  const triggers = [...header.querySelectorAll<HTMLElement>('[data-trigger]')];
  const panels = [...header.querySelectorAll<HTMLElement>('[data-panel]')];
  let active: number | null = null;
  let hoverTimer = 0;
  let leaveTimer = 0;
  let frame = 0;

  const panelOf = (key: number) => panels.find((el) => el.dataset.panel === String(key));
  const triggerOf = (key: number) => triggers.find((el) => el.dataset.trigger === String(key));

  const resetPanels = (panel: HTMLElement) => {
    panel.querySelectorAll<HTMLElement>('[data-sub]').forEach((sub) => (sub.hidden = true));
    panel
      .querySelectorAll<HTMLElement>('[data-sub-trigger]')
      .forEach((trig) => trig.setAttribute('aria-expanded', 'false'));
  };

  const place = (key: number, skipTransition: boolean) => {
    const panel = panelOf(key);
    const trigger = triggerOf(key);
    if (!panel || !trigger) return;

    const width = panel.offsetWidth;
    const height = panel.offsetHeight;
    const navRect = nav.getBoundingClientRect();
    const trigRect = trigger.getBoundingClientRect();
    const center = trigRect.left + trigRect.width / 2 - navRect.left;
    const min = EDGE - navRect.left;
    const max = document.documentElement.clientWidth - EDGE - navRect.left - width;
    const x = Math.max(min, Math.min(center - width / 2, max));

    if (skipTransition || instant) pop.setAttribute('data-instant', '');
    pop.style.setProperty('--pop-w', `${width}px`);
    pop.style.setProperty('--pop-h', `${height}px`);
    pop.style.setProperty('--pop-x', `${x}px`);
    pop.style.setProperty('--caret-x', `${center - x}px`);

    if (skipTransition || instant) {
      void pop.offsetWidth;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => pop.removeAttribute('data-instant'));
    }
  };

  const open = (key: number) => {
    clearTimeout(hoverTimer);
    const previous = active;
    if (previous === key) return;
    active = key;
    const direction = previous === null ? 0 : key > previous ? 1 : -1;

    for (const panel of panels) {
      if (panel.dataset.panel === String(key)) {
        panel.style.setProperty('--enter', String(direction));
        panel.removeAttribute('data-leave');
        panel.setAttribute('data-active', '');
      } else if (previous !== null && panel.dataset.panel === String(previous)) {
        panel.style.setProperty('--leave', String(direction));
        panel.setAttribute('data-leave', '');
        panel.removeAttribute('data-active');
        resetPanels(panel);
      } else {
        panel.removeAttribute('data-active');
        panel.removeAttribute('data-leave');
      }
    }
    for (const trigger of triggers) {
      trigger.setAttribute('aria-expanded', String(trigger.dataset.trigger === String(key)));
    }
    place(key, previous === null);
    pop.setAttribute('data-open', '');
  };

  const close = (refocus = false) => {
    if (active === null) return;
    const previous = active;
    active = null;
    pop.removeAttribute('data-open');
    for (const trigger of triggers) trigger.setAttribute('aria-expanded', 'false');
    for (const panel of panels) {
      panel.removeAttribute('data-active');
      panel.removeAttribute('data-leave');
      resetPanels(panel);
    }
    if (refocus) triggerOf(previous)?.focus();
  };

  const showSub = (trigger: HTMLElement) => {
    const panel = trigger.closest<HTMLElement>('[data-panel]');
    if (!panel) return null;
    const key = trigger.dataset.subTrigger;
    let match: HTMLElement | null = null;
    panel.querySelectorAll<HTMLElement>('[data-sub]').forEach((sub) => {
      const on = sub.dataset.sub === key;
      sub.hidden = !on;
      if (on) match = sub;
    });
    panel
      .querySelectorAll<HTMLElement>('[data-sub-trigger]')
      .forEach((trig) => trig.setAttribute('aria-expanded', String(trig === trigger)));
    if (active !== null) place(active, false);
    return match;
  };

  for (const trigger of triggers) {
    const key = Number(trigger.dataset.trigger);
    trigger.addEventListener(
      'click',
      () => (active === key ? close() : open(key)),
      signal,
    );
    trigger.addEventListener(
      'pointerenter',
      (event) => {
        if ((event as PointerEvent).pointerType !== 'mouse') return;
        clearTimeout(hoverTimer);
        clearTimeout(leaveTimer);
        hoverTimer = window.setTimeout(() => open(key), active === null ? HOVER_MS : 0);
      },
      signal,
    );
    trigger.addEventListener('pointerleave', () => clearTimeout(hoverTimer), signal);
    trigger.addEventListener(
      'keydown',
      (event) => {
        if (event.key !== 'ArrowDown') return;
        event.preventDefault();
        open(key);
        panelOf(key)?.querySelector<HTMLElement>('a')?.focus();
      },
      signal,
    );
  }

  nav.addEventListener(
    'pointerleave',
    (event) => {
      if ((event as PointerEvent).pointerType !== 'mouse') return;
      leaveTimer = window.setTimeout(() => close(), LEAVE_MS);
    },
    signal,
  );
  nav.addEventListener('pointerenter', () => clearTimeout(leaveTimer), signal);

  for (const trigger of header.querySelectorAll<HTMLElement>('[data-sub-trigger]')) {
    trigger.addEventListener('pointerenter', () => showSub(trigger), signal);
    trigger.addEventListener('focus', () => showSub(trigger), signal);
    trigger.addEventListener(
      'keydown',
      (event) => {
        if (event.key !== 'ArrowRight') return;
        event.preventDefault();
        showSub(trigger)?.querySelector<HTMLElement>('a')?.focus();
      },
      signal,
    );
  }

  for (const link of header.querySelectorAll<HTMLElement>('[data-main-col] a:not([data-sub-trigger])')) {
    const tidy = () => {
      const panel = link.closest<HTMLElement>('[data-panel]');
      if (panel && panel.querySelector('[data-sub]:not([hidden])')) {
        resetPanels(panel);
        if (active !== null) place(active, false);
      }
    };
    link.addEventListener('pointerenter', tidy, signal);
    link.addEventListener('focus', tidy, signal);
  }

  for (const sub of header.querySelectorAll<HTMLElement>('[data-sub]')) {
    sub.addEventListener(
      'keydown',
      (event) => {
        if (event.key !== 'ArrowLeft') return;
        event.preventDefault();
        header.querySelector<HTMLElement>(`[data-sub-trigger="${sub.dataset.sub}"]`)?.focus();
      },
      signal,
    );
  }

  header.addEventListener(
    'keydown',
    (event) => {
      if (event.key === 'Escape' && active !== null) close(true);
    },
    signal,
  );

  nav.addEventListener(
    'focusout',
    (event) => {
      const next = (event as FocusEvent).relatedTarget as Node | null;
      if (!next || !nav.contains(next)) close();
    },
    signal,
  );

  document.addEventListener(
    'pointerdown',
    (event) => {
      if (active !== null && !nav.contains(event.target as Node)) close();
    },
    signal,
  );

  window.addEventListener('resize', () => active !== null && place(active, true), signal);
}

for (const header of document.querySelectorAll<HTMLElement>('[data-section="surge-site-header"]')) {
  initDrawer(header);
  initPin(header);
  initMorphNav(header);
}
