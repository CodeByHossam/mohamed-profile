import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Central animation settings.
 * Adjust these values anytime to control scroll/title motion across the site.
 *
 * Quick guide:
 * - Bigger x (e.g. -120) = more noticeable slide.
 * - Smaller x (e.g. -20)  = subtle slide.
 * - Lower opacity (0)     = full fade-in. Use 0.2 for a softer fade.
 * - duration              = speed in seconds (0.6 fast, 1.0 slower).
 * - start "top 85%"       = triggers when title is near the lower viewport.
 *   Use "top 90%" to trigger earlier, "top 70%" to trigger later.
 */
export const motionConfig = {
  sectionTitle: {
    // Start state (before reveal)
    from: {
      x: -80,      // horizontal slide distance in px (negative = from left). Increase for a stronger effect.
      opacity: 0,  // starting opacity (0 = invisible, 1 = fully visible)
      // y: 0,     // optional vertical offset (e.g. 20 to slide up)
      // scale: 0.98, // optional subtle scale-in
    },

    // End state / tween settings
    to: {
      x: 0,              // final position
      opacity: 1,        // final opacity
      duration: 0.8,     // animation length in seconds
      ease: 'power2.out',// easing curve (e.g. 'power3.out', 'expo.out', 'none')
      delay: 0,          // delay before animation starts (seconds)
      clearProps: 'transform', // cleans inline transform after anim (keeps layout clean)
    },

    // ScrollTrigger settings
    trigger: {
      start: 'top 85%', // when animation starts (element position / viewport position)
      // end: 'bottom 20%', // optional end point (useful with scrub)
      once: true,       // true = animate once; false = allow replay
      // scrub: false,  // true/number = tie animation to scroll position
      // markers: false, // true = show debug markers during development
    },
  },

  /**
   * Car-carry title effect (used on main section titles).
   * The car is IN FRONT of the title (to the right of it) and "grabs/pulls" it in.
   * Sequence:
   *   1) car drives in from the left
   *   2) title (icon + text) follows right behind it (looks grabbed/pulled)
   *   3) both settle in place
   *   4) car continues driving right and vanishes off-screen, leaving smoke behind
   */
  sectionTitleCar: {
    // Car movement (the puller / front element)
    car: {
      from: { x: -260, opacity: 0 }, // car starts far left
      to:   { x: 0, opacity: 1, duration: 0.9, ease: 'power2.out' }, // car arrives at its place (in front of title)
      exit: { x: 420, opacity: 0, duration: 0.8, ease: 'power1.in', delay: 0.2 }, // car drives away right and vanishes
    },

    // Title movement (icon + text block gets pulled in behind the car)
    title: {
      from: { x: -220, opacity: 0 }, // title starts left (behind the car)
      to:   { x: 0, opacity: 1, duration: 0.85, ease: 'power2.out' }, // title arrives
      followDelay: 0.12, // seconds after car starts (small gap so car looks like it's grabbing/pulling)
    },

    // Smoke/exhaust puffs behind the car (elements with [data-smoke-puff] inside the car).
    smoke: {
      enabled: true,
      // Initial hidden state for puffs
      from: { opacity: 0, scale: 0.4, x: 0, y: 0 },
      // Puff "pop" (appears)
      pop: {
        opacity: 0.8,    // max puff opacity (increase for stronger smoke)
        scale: 1,        // initial puff size
        duration: 0.16,
        ease: 'power1.out',
        stagger: 0.07,   // delay between each puff
      },
      // Puff drift/fade (floats backward and up, then disappears)
      drift: {
        opacity: 0,
        scale: 2.6,      // grows as it fades
        x: -48,          // drifts left (behind the car as car moves right)
        y: -18,          // drifts upward
        duration: 0.9,
        ease: 'power1.out',
        stagger: 0.1,
      },
    },

    trigger: {
      start: 'top 85%',
      once: true,
    },
  },
};

/**
 * Apply the section-title reveal animation to a DOM element.
 * Returns a cleanup function (call it on unmount).
 */
export function revealSectionTitle(element) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !element) return () => {};

  const { from, to, trigger } = motionConfig.sectionTitle;
  const ctx = gsap.context(() => {
    gsap.fromTo(element, from, {
      ...to,
      scrollTrigger: {
        trigger: element, // the element that triggers the animation
        ...trigger,
      },
    });
  }, element);

  return () => ctx.revert();
}

/**
 * Car-grab title effect:
 * - Car (front) drives in from left.
 * - Title block (icon + text) follows behind it, so it feels like the car grabbed/pulled the title.
 * - Car then continues right and vanishes, leaving smoke puffs behind.
 *
 * @param {HTMLElement} triggerEl - element used for ScrollTrigger start
 * @param {HTMLElement} carEl     - car icon element (placed in front/right of title)
 * @param {HTMLElement} titleEl   - title block element (icon + text)
 */
export function revealSectionTitleWithCar(triggerEl, carEl, titleEl) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !triggerEl) return () => {};

  const { car, title, smoke, trigger } = motionConfig.sectionTitleCar;
  const ctx = gsap.context(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerEl,
        ...trigger,
      },
    });

    const puffs = carEl ? Array.from(carEl.querySelectorAll('[data-smoke-puff]')) : [];
    if (puffs.length) {
      gsap.set(puffs, smoke?.from || { opacity: 0, scale: 0.35, x: 0, y: 0 });
    }

    // Car leads (front).
    if (carEl) {
      tl.fromTo(carEl, car.from, { ...car.to }, 0);
    }

    // Title block follows slightly behind the car (grab/pull feel).
    if (titleEl) {
      tl.fromTo(titleEl, title.from, { ...title.to }, title.followDelay || 0);
    } else {
      // Fallback: animate the whole row if no title element provided.
      tl.fromTo(triggerEl, title.from, { ...title.to }, 0);
    }

    // Smoke puffs burst behind the car as it drives away.
    if (puffs.length && smoke?.enabled !== false) {
      const exitTime = `>${car.exit?.delay ?? 0}`; // when car starts exiting
      tl.to(
        puffs,
        { ...(smoke?.pop || { opacity: 0.95, scale: 1, duration: 0.16, stagger: 0.07, ease: 'power1.out' }) },
        exitTime,
      );
      tl.to(
        puffs,
        { ...(smoke?.drift || { opacity: 0, scale: 2.6, x: -48, y: -18, duration: 0.9, stagger: 0.1, ease: 'power1.out' }) },
        '>-0.05', // drift starts just after pop begins (no opacity/scale property conflict)
      );
    }

    // Car keeps going right and disappears.
    if (carEl) {
      tl.to(carEl, { ...car.exit }, puffs.length && smoke?.enabled !== false ? '<0.05' : undefined);
    }
  }, triggerEl);

  return () => ctx.revert();
}
