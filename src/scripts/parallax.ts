import type { gsap as GsapType } from 'gsap';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';

/**
 * Merkezi parallax yardımcısı.
 *
 * Kullanım: herhangi bir elemana `data-speed="0.2"` ekle, sayfada `initParallax()` çağır.
 *   - data-speed > 0 → eleman scroll'dan daha yavaş akar (geride kalır, "uzak" hissi)
 *   - data-speed < 0 → eleman scroll'dan hızlı akar ("yakın" hissi)
 *   - data-speed-mobile (opsiyonel) → <768px için özel değer; yoksa değer MOBILE_FACTOR ile çarpılır
 *   - data-parallax-root (opsiyonel, üst eleman) → tetikleyici; yoksa elemanın kendisi
 *
 * Performans: GSAP dinamik import edilir. Sayfada `[data-speed]` yoksa ya da kullanıcı
 * hareketi azaltmak istiyorsa GSAP hiç indirilmez. Yalnızca `transform` animasyonlanır.
 */

const MOBILE_QUERY = '(max-width: 767px)';
const MOTION_QUERY = '(prefers-reduced-motion: no-preference)';
const MOBILE_FACTOR = 0.3;

let started = false;
let lenisConnected = false;
let ScrollTrigger: typeof ScrollTriggerType | undefined;

function connectLenis(): void {
  const lenis = window.__lenis;
  if (!lenis || lenisConnected || !ScrollTrigger) return;
  lenis.on('scroll', ScrollTrigger.update);
  lenisConnected = true;
}

function readSpeed(el: HTMLElement, mobile: boolean): number {
  const override = mobile ? el.dataset.speedMobile : undefined;
  const value = Number.parseFloat(override ?? el.dataset.speed ?? '0');
  if (!Number.isFinite(value)) return 0;
  return mobile && override === undefined ? value * MOBILE_FACTOR : value;
}

export async function initParallax(): Promise<void> {
  if (started) return;
  if (!document.querySelector('[data-speed]')) return;
  if (!window.matchMedia(MOTION_QUERY).matches) return;
  started = true;

  const [{ gsap }, st] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
  ScrollTrigger = st.ScrollTrigger;
  (gsap as typeof GsapType).registerPlugin(ScrollTrigger);

  connectLenis();
  window.addEventListener('lenis:ready', connectLenis);
  // Görseller/fontlar yüklenince ölçüler değişir.
  window.addEventListener('load', () => ScrollTrigger?.refresh(), { once: true });

  const mm = gsap.matchMedia();

  mm.add({ motion: MOTION_QUERY, mobile: MOBILE_QUERY }, (context) => {
    const { motion, mobile } = context.conditions as { motion: boolean; mobile: boolean };
    if (!motion) return;

    document.querySelectorAll<HTMLElement>('[data-speed]').forEach((el) => {
      const speed = readSpeed(el, mobile);
      if (speed === 0) return;

      const trigger = el.closest<HTMLElement>('[data-parallax-root]') ?? el;
      // Sayfanın en üstündeki bölüm ekrana zaten girmiş başlar.
      const startsAtTop = trigger.getBoundingClientRect().top + window.scrollY <= 1;
      const distance = () => (startsAtTop ? trigger.offsetHeight : trigger.offsetHeight + window.innerHeight);

      gsap.fromTo(
        el,
        { y: 0 },
        {
          y: () => speed * distance(),
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger,
            start: startsAtTop ? 'top top' : 'top bottom',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
            // will-change yalnızca eleman aktifken.
            onToggle: (self) => {
              el.style.willChange = self.isActive ? 'transform' : 'auto';
            },
          },
        },
      );
    });

    return () => {
      document.querySelectorAll<HTMLElement>('[data-speed]').forEach((el) => {
        el.style.willChange = 'auto';
      });
    };
  });
}

/** İçerik boyutu değişince (filtre vb.) tetikleyicileri yeniden ölç. */
export function refreshParallax(): void {
  ScrollTrigger?.refresh();
}
