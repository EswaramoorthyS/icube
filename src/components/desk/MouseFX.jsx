import { useEffect, useRef, useState } from 'react';

/**
 * Pointer effects: a lagging ring + dot cursor and click ripples.
 * Only runs for fine pointers and is disabled for reduced-motion users.
 */
export default function MouseFX() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const enabledRef = useRef(false);
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const fine = window.matchMedia('(pointer: fine)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    let running = false;

    const center = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { x: center.x, y: center.y, tx: center.x, ty: center.y };

    const paintCursor = () => {
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${pos.x.toFixed(2)}px, ${pos.y.toFixed(2)}px, 0)`;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${pos.tx}px, ${pos.ty}px, 0)`;
      if (ringRef.current) ringRef.current.style.opacity = enabledRef.current ? '1' : '0';
      if (dotRef.current) dotRef.current.style.opacity = enabledRef.current ? '1' : '0';
    };

    const loop = () => {
      pos.x += (pos.tx - pos.x) * 0.16;
      pos.y += (pos.ty - pos.y) * 0.16;
      paintCursor();
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const applyEnabled = () => {
      enabledRef.current = fine.matches && !reduce.matches;
      if (enabledRef.current) start();
      else stop();
      paintCursor();
    };

    const onMove = (event) => {
      pos.tx = event.clientX;
      pos.ty = event.clientY;
    };

    const onOver = (event) => {
      if (!ringRef.current) return;
      const target = event.target instanceof Element
        ? event.target.closest('button, a, input, select, textarea, [role="button"], [data-cursor="hover"]')
        : null;
      ringRef.current.classList.toggle('is-hover', Boolean(target));
    };

    const onDown = (event) => {
      if (!enabledRef.current) return;
      const id = `${Date.now()}-${Math.random()}`;
      setRipples((prev) => [...prev.slice(-4), { id, x: event.clientX, y: event.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((ripple) => ripple.id !== id));
      }, 680);
    };

    applyEnabled();
    if (fine.addEventListener) fine.addEventListener('change', applyEnabled);
    if (reduce.addEventListener) reduce.addEventListener('change', applyEnabled);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    document.addEventListener('mouseover', onOver, true);

    return () => {
      stop();
      if (fine.removeEventListener) fine.removeEventListener('change', applyEnabled);
      if (reduce.removeEventListener) reduce.removeEventListener('change', applyEnabled);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseover', onOver, true);
    };
  }, []);

  return (
    <div className="mouse-fx" aria-hidden="true">
      <div ref={ringRef} className="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" />
      {ripples.map((ripple) => (
        <span key={ripple.id} className="cursor-ripple" style={{ left: ripple.x, top: ripple.y }} />
      ))}
    </div>
  );
}
