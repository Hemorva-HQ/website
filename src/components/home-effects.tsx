'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/**
 * Home page motion: Lenis smooth scroll synced to GSAP ScrollTrigger,
 * plus neobrutalism-flavoured reveals (hard steps, no soft fades).
 * Reduced-motion users get a static page with no smooth scroll.
 */
export function HomeEffects() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    gsap.registerPlugin(ScrollTrigger);

    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!reduced) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const ctx = gsap.context(() => {
      if (reduced) return;

      // Hero entrance: stepped block reveal up.
      gsap.from('.hm-reveal', {
        y: 28,
        autoAlpha: 0,
        duration: 0.55,
        ease: 'power3.out',
        stagger: 0.09,
        clearProps: 'transform,opacity,visibility',
      });

      // Section blocks slam in from below with a hard shadow snap.
      gsap.utils.toArray<HTMLElement>('.hm-block').forEach((el) => {
        gsap.from(el, {
          y: 44,
          autoAlpha: 0,
          duration: 0.5,
          ease: 'power4.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Request rows stagger in.
      gsap.from('.hm-row', {
        x: -24,
        autoAlpha: 0,
        duration: 0.45,
        ease: 'power3.out',
        stagger: 0.08,
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
          trigger: '.hm-rows',
          start: 'top 85%',
          once: true,
        },
      });

      // Marquee strip drifts sideways as it enters.
      gsap.from('.hm-marquee-track', {
        xPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hm-marquee',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Rotated stamps settle with a tiny overshoot.
      gsap.from('.hm-stamp', {
        scale: 0.85,
        autoAlpha: 0,
        duration: 0.5,
        ease: 'back.out(2.2)',
        stagger: 0.12,
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
          trigger: '.hm-stamps',
          start: 'top 88%',
          once: true,
        },
      });
    });

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize);
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 350);

    return () => {
      window.clearTimeout(t);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(rafId);
      ctx.revert();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
      lenis?.destroy();
    };
  }, []);

  return null;
}