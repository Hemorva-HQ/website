'use client';
import * as React from 'react';
import gsap from 'gsap';

/**
 * Neobrutalism page scrollbar: square red thumb on a cream rail with
 * ink borders, drag-to-scroll, synced to Lenis when present.
 * Pattern copied from ADBKit's CustomScrollbar (the safe reference):
 * native scrollbar is hidden only after JS runs (html.js-scroll),
 * touch/reduced-motion/short pages keep the native bar.
 */
export function CustomScrollbar() {
  const railRef = React.useRef<HTMLDivElement>(null);
  const thumbRef = React.useRef<HTMLDivElement>(null);
  const hideTimer = React.useRef<number | null>(null);

  React.useEffect(() => {
    const rail = railRef.current;
    const thumb = thumbRef.current;
    if (!rail || !thumb) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const tooShort = () => document.documentElement.scrollHeight <= window.innerHeight + 8;
    if (isTouch || tooShort()) {
      rail.style.display = 'none';
      return;
    }

    // JS is running and motion is allowed: hide the native bar so this
    // custom one is the only scrollbar. Removed again on cleanup.
    document.documentElement.classList.add('js-scroll');

    type LenisI = {
      scroll: number;
      limit: number;
      on: (e: string, cb: (p: { scroll: number; limit: number; progress: number }) => void) => void;
      off?: (e: string, cb: (...a: unknown[]) => void) => void;
      scrollTo: (y: number, o?: { immediate?: boolean }) => void;
    };
    const getLenis = () => (window as unknown as { __lenis?: LenisI }).__lenis as LenisI | undefined;
    let lastThumbH = 0;

    const syncThumb = (progress: number) => {
      const vpH = window.innerHeight;
      const maxY = vpH - lastThumbH - 8;
      const y = 4 + Math.max(0, Math.min(1, progress)) * Math.max(0, maxY);
      thumb.style.transform = `translate3d(0, ${y}px, 0)`;
    };

    const showActive = () => {
      rail.classList.add('is-scrolling');
      rail.classList.remove('is-idle');
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
      hideTimer.current = window.setTimeout(() => {
        rail.classList.remove('is-scrolling');
        rail.classList.add('is-idle');
      }, 1500) as unknown as number;
    };

    const currentProgress = () => {
      const l = getLenis();
      const maxDoc = document.documentElement.scrollHeight - window.innerHeight;
      if (maxDoc <= 0) return 0;
      if (l) {
        const lim = l.limit > 0 ? l.limit : maxDoc;
        return Math.max(0, Math.min(1, l.scroll / lim));
      }
      return Math.max(0, Math.min(1, window.scrollY / maxDoc));
    };

    const updateMetrics = () => {
      if (tooShort()) {
        rail.style.display = 'none';
        return;
      }
      rail.style.display = '';
      const vpH = window.innerHeight;
      const scrollH = document.documentElement.scrollHeight;
      const ratio = vpH / scrollH;
      const thumbH = Math.max(24, Math.min(vpH * 0.44, vpH * ratio));
      lastThumbH = thumbH;
      gsap.set(thumb, { height: thumbH });
      syncThumb(currentProgress());
    };

    const onLenisScroll = (p: { progress: number; scroll: number; limit: number }) => {
      const lim = p.limit > 0 ? p.limit : document.documentElement.scrollHeight - window.innerHeight;
      const prog = lim > 0 ? p.scroll / lim : p.progress;
      syncThumb(prog);
      showActive();
    };

    const onNativeScroll = () => {
      syncThumb(currentProgress());
      showActive();
    };

    updateMetrics();

    const lenisNow = getLenis();
    if (lenisNow) {
      lenisNow.on('scroll', onLenisScroll);
    } else {
      let tries = 0;
      const poll = window.setInterval(() => {
        const l = getLenis();
        tries++;
        if (l || tries > 20) {
          window.clearInterval(poll);
          if (l) l.on('scroll', onLenisScroll);
        }
      }, 100);
    }
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    syncThumb(currentProgress());

    const ro = new ResizeObserver(updateMetrics);
    ro.observe(document.documentElement);
    ro.observe(document.body);
    window.addEventListener('resize', updateMetrics);

    let dragStartY = 0;
    let dragStartProgress = 0;
    let isDragging = false;

    const getProgress = () => currentProgress();

    const scrollToProgress = (prog: number) => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = prog * max;
      const l = getLenis();
      if (l) l.scrollTo(y, { immediate: isDragging });
      else window.scrollTo(0, y);
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartY = e.clientY;
      dragStartProgress = getProgress();
      thumb.setPointerCapture(e.pointerId);
      rail.classList.add('is-dragging', 'is-scrolling');
      rail.classList.remove('is-idle');
      e.preventDefault();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const deltaY = e.clientY - dragStartY;
      const vpH = window.innerHeight;
      const maxThumbY = vpH - lastThumbH - 8;
      if (maxThumbY <= 0) return;
      const deltaProg = deltaY / maxThumbY;
      const next = Math.max(0, Math.min(1, dragStartProgress + deltaProg));
      scrollToProgress(next);
    };

    const onPointerUp = () => {
      isDragging = false;
      rail.classList.remove('is-dragging');
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
      hideTimer.current = window.setTimeout(() => {
        rail.classList.remove('is-scrolling');
        rail.classList.add('is-idle');
      }, 1500) as unknown as number;
    };

    const onRailClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement) === thumb) return;
      const rect = rail.getBoundingClientRect();
      const clickY = e.clientY - rect.top;
      const vpH = window.innerHeight;
      const maxThumbY = vpH - lastThumbH - 8;
      const prog = maxThumbY > 0 ? (clickY - lastThumbH / 2 - 4) / maxThumbY : 0;
      scrollToProgress(Math.max(0, Math.min(1, prog)));
    };

    thumb.addEventListener('pointerdown', onPointerDown as unknown as EventListener);
    window.addEventListener('pointermove', onPointerMove as unknown as EventListener);
    window.addEventListener('pointerup', onPointerUp as unknown as EventListener);
    rail.addEventListener('click', onRailClick as unknown as EventListener);

    return () => {
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
      ro.disconnect();
      window.removeEventListener('resize', updateMetrics);
      window.removeEventListener('scroll', onNativeScroll);
      const l = getLenis();
      if (l?.off) l.off('scroll', onLenisScroll as unknown as (...a: unknown[]) => void);
      window.removeEventListener('pointermove', onPointerMove as unknown as EventListener);
      window.removeEventListener('pointerup', onPointerUp as unknown as EventListener);
      rail.removeEventListener('click', onRailClick as unknown as EventListener);
      thumb.removeEventListener('pointerdown', onPointerDown as unknown as EventListener);
      document.documentElement.classList.remove('js-scroll');
    };
  }, []);

  return (
    <div ref={railRef} className="custom-scrollbar is-idle" aria-hidden="true">
      <div ref={thumbRef} className="custom-scrollbar-thumb" />
    </div>
  );
}