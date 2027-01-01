import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Content is visible by default; motion is added only for people who have not asked for less of it.
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  gsap.from('[data-reveal]', { y: 16, opacity: 0, duration: 0.35, ease: 'power2.out', stagger: 0.03, clearProps: 'all' });
  for (const step of document.querySelectorAll('[data-step]')) {
    gsap.from(step, { y: 32, opacity: 0, duration: 0.5, ease: 'power2.out', scrollTrigger: { trigger: step, start: 'top 85%', once: true } });
  }
});
