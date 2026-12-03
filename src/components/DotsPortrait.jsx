import { useEffect, useRef } from 'react';
import { facts } from '../data/content';

/* Halftone dots resolve into the real photo as the page scrolls.
   The real <img> stays in the DOM (alt text, SEO, no-JS, reduced motion). */
export default function DotsPortrait() {
  const fig = useRef(null), img = useRef(null), cv = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const im = img.current, c = cv.current;
    if (!im || !c || reduce) return undefined;
    const N = 56;                              // dot grid
    let cells = null, raf = 0, p = -1, size = 0, dpr = 1;
    const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

    const sample = () => {
      const o = document.createElement('canvas'); o.width = o.height = N;
      const g = o.getContext('2d', { willReadFrequently: true });
      g.drawImage(im, 0, 0, N, N);
      const d = g.getImageData(0, 0, N, N).data; cells = new Float32Array(N * N);
      for (let i = 0; i < N * N; i++) {
        const l = (0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) / 255;
        cells[i] = Math.max(0, Math.min(1, (1 - l) * 1.25));
      }
    };
    const resize = () => { dpr = Math.min(2, window.devicePixelRatio || 1); size = im.clientWidth; c.width = c.height = Math.round(size * dpr); c.style.width = c.style.height = size + 'px'; p = -1; frame(); };
    const frame = () => {
      raf = 0;
      if (!cells || !size) return;
      const q = Math.max(0, Math.min(1, window.scrollY / (window.innerHeight * 0.5)));
      if (Math.abs(q - p) < 0.004) return;
      p = q;
      const k = smooth(0.5, 1, q);            // photo fades in over the second half
      im.style.opacity = String(k);
      c.style.opacity = String(1 - k * 0.98);
      const g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, size, size);
      g.fillStyle = getComputedStyle(c).color;
      const cs = size / N, grow = 0.45 + 0.55 * smooth(0, 0.6, q);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const v = cells[y * N + x]; if (v < 0.06) continue;
        const r = cs * 0.62 * Math.sqrt(v) * grow;
        g.beginPath(); g.arc((x + 0.5) * cs, (y + 0.5) * cs, r, 0, 6.2832); g.fill();
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const start = () => { sample(); resize(); };
    im.style.opacity = '0';
    if (im.complete) start(); else im.addEventListener('load', start, { once: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', resize); };
  }, []);

  return (
    <figure className="hero-portrait dots-wrap" ref={fig}>
      <img ref={img} src={facts.photo} alt={`${facts.name.en} — portrait`} width="720" height="720" loading="eager" decoding="async" />
      <canvas ref={cv} className="dots-canvas" aria-hidden="true" />
      <figcaption className="eyebrow">{facts.city.en}</figcaption>
    </figure>
  );
}
