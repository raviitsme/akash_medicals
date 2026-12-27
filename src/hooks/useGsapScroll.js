import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Reusable GSAP ScrollTrigger hook for sequential 3D perspective reveals.
// Uses clearProps so hover/tilt inline transforms keep working after entrance.
export function useGsapSection3D(scopeRef, options = {}) {
  const { stagger = 0.1, start = 'top 84%' } = options;

  useLayoutEffect(() => {
    const el = scopeRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // 1. Section heading reveal in 3D depth
      const headings = el.querySelectorAll('[data-gsap-heading]');
      if (headings.length) {
        gsap.fromTo(
          headings,
          { opacity: 0, y: 36, rotationX: 18, transformPerspective: 1000 },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 0.78,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start,
              once: true,
            },
          }
        );
      }

      // 2. Staggered 3D flip/rise cards
      const cards = el.querySelectorAll('[data-gsap-card]');
      if (cards.length) {
        gsap.fromTo(
          cards,
          {
            opacity: 0,
            y: 54,
            scale: 0.94,
            rotationX: 16,
            transformPerspective: 1100,
            transformOrigin: 'center bottom',
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotationX: 0,
            duration: 0.78,
            stagger,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: cards[0],
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      // 3. Left / Right opposing 3D wing entrances
      const leftEls = el.querySelectorAll('[data-gsap-left]');
      if (leftEls.length) {
        gsap.fromTo(
          leftEls,
          {
            opacity: 0,
            x: -48,
            rotationY: 16,
            transformPerspective: 1200,
          },
          {
            opacity: 1,
            x: 0,
            rotationY: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: leftEls[0],
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      const rightEls = el.querySelectorAll('[data-gsap-right]');
      if (rightEls.length) {
        gsap.fromTo(
          rightEls,
          {
            opacity: 0,
            x: 48,
            rotationY: -16,
            transformPerspective: 1200,
          },
          {
            opacity: 1,
            x: 0,
            rotationY: 0,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: rightEls[0],
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      // 4. Sequential cascading rows (used in Medicine Stock table/list)
      const rows = el.querySelectorAll('[data-gsap-row]');
      if (rows.length) {
        gsap.fromTo(
          rows,
          { opacity: 0, y: 20, x: -10 },
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 0.45,
            stagger: 0.045,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el.querySelector('[data-gsap-table]') || rows[0],
              start: 'top 84%',
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [scopeRef, stagger, start]);
}
