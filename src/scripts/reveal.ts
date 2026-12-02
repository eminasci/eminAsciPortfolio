/**
 * Ölçülü scroll reveal: `data-reveal` taşıyan elemanlar görünüme girince bir kez
 * hafifçe yükselip belirir. Opsiyonel: data-reveal-delay="0.1" (saniye).
 *
 * - Reduced-motion'da çalışmaz ve GSAP indirilmez (içerik baştan görünür).
 * - Sayfa açıldığında zaten ekranda olan elemanlar animasyonlanmaz (titreme/flash olmasın).
 */
let started = false;

export async function initReveal(): Promise<void> {
  if (started) return;
  if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

  const all = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  const threshold = window.innerHeight * 0.88;
  const pending = all.filter((el) => el.getBoundingClientRect().top > threshold);
  if (pending.length === 0) return;
  started = true;

  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
  gsap.registerPlugin(ScrollTrigger);

  pending.forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 28,
      duration: 0.9,
      ease: 'power3.out',
      delay: Number.parseFloat(el.dataset.revealDelay ?? '0') || 0,
      clearProps: 'opacity,transform',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    });
  });
}
