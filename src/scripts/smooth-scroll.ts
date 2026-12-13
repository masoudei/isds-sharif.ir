import Lenis from 'lenis';

declare global {
  interface Window {
    lenis?: Lenis;
  }
}

const reduced = navigator.webdriver || matchMedia('(prefers-reduced-motion: reduce)').matches;

if (document.documentElement.dataset.smoothScroll === 'true' && !reduced) {
  const lenis = new Lenis({
    duration: 1.4,
    easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
    wheelMultiplier: 0.9,
    autoRaf: true,
  });
  window.lenis = lenis;
}
