import Lenis from 'lenis';

declare global {
  interface Window {
    __lenis?: Lenis | undefined;
  }
}

/** Kullanıcı hareketi azaltmak istiyorsa smooth scroll kurulmaz. */
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Lenis kurulumu. reduced-motion'da hiç başlatılmaz (native scroll kalır).
 * GSAP ScrollTrigger entegrasyonu Faz 2'de `window.__lenis` üzerinden bağlanır.
 */
export function initLenis(): Lenis | null {
  if (prefersReducedMotion()) return null;
  if (window.__lenis) return window.__lenis;

  const lenis = new Lenis({
    duration: 1.1,
    easing: (t: number) => 1 - Math.pow(1 - t, 4),
    smoothWheel: true,
    // Dokunmatikte native kaydırma korunur (daha doğal ve performanslı).
    syncTouch: false,
  });

  window.__lenis = lenis;
  // parallax.ts gibi tüketiciler Lenis hazır olunca scroll olayına bağlanır.
  window.dispatchEvent(new Event('lenis:ready'));

  // GSAP yüklüyse ticker'ı o sürsün (Faz 2), değilse kendi rAF döngümüz.
  let rafId = 0;
  const raf = (time: number) => {
    lenis.raf(time);
    rafId = requestAnimationFrame(raf);
  };
  rafId = requestAnimationFrame(raf);

  // Sekme gizliyken gereksiz çalışma.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else {
      rafId = requestAnimationFrame(raf);
    }
  });

  // Kullanıcı sonradan reduced-motion açarsa smooth scroll'u kapat.
  window
    .matchMedia('(prefers-reduced-motion: reduce)')
    .addEventListener('change', (e) => {
      if (e.matches) {
        cancelAnimationFrame(rafId);
        lenis.destroy();
        window.__lenis = undefined;
      }
    });

  // Sayfa içi #hash linkleri Lenis ile yumuşak kaysın.
  document.addEventListener('click', (event) => {
    const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!anchor || !window.__lenis) return;
    const hash = anchor.getAttribute('href');
    if (!hash || hash === '#') return;
    const target = document.querySelector<HTMLElement>(hash);
    if (!target) return;
    event.preventDefault();
    window.__lenis.scrollTo(target, { offset: 0 });
    history.pushState(null, '', hash);
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });

  return lenis;
}
