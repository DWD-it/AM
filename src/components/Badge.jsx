import { useEffect, useRef } from 'react';
import { facts } from '../data/content';

/* Draggable lanyard ID card. No physics library: one small spring-damper
   loop that only runs while the card is moving. Pointer events cover mouse and touch. */
export default function Badge() {
  const card = useRef(null);
  const strap = useRef(null);
  const wrap = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = card.current, line = strap.current, box = wrap.current;
    if (!el || !line || !box) return undefined;
    const s = { x: 0, y: 0, vx: 0, vy: 0, drag: false, ox: 0, oy: 0, raf: 0, t: 0 };
    const K = 90, D = 7;           // spring and damping
    const draw = () => {
      const rot = Math.max(-35, Math.min(35, s.x * 0.22 + s.vx * 0.012));
      el.style.transform = `translate(${s.x}px, ${s.y}px) rotate(${rot}deg)`;
      const w = box.clientWidth, top = window.innerWidth >= 900 ? -260 : -36, cx = w / 2;
      const ex = cx + s.x, ey = 56 + s.y + 10;
      line.setAttribute('d', `M ${cx} ${top} Q ${cx + s.x * 0.2} ${ey * 0.6} ${ex} ${ey}`);
    };
    const step = (t) => {
      const dt = Math.min(0.032, (t - s.t) / 1000 || 0.016); s.t = t;
      if (!s.drag) {
        s.vx += (-K * s.x - D * s.vx) * dt;
        s.vy += (-K * s.y - D * s.vy) * dt;
        s.x += s.vx * dt; s.y += s.vy * dt;
      }
      draw();
      if (s.drag || Math.abs(s.x) + Math.abs(s.y) + Math.abs(s.vx) + Math.abs(s.vy) > 0.3) {
        s.raf = requestAnimationFrame(step);
      } else { s.x = s.y = s.vx = s.vy = 0; draw(); s.raf = 0; }
    };
    const kick = () => { if (!s.raf) { s.t = performance.now(); s.raf = requestAnimationFrame(step); } };
    const down = (e) => { s.drag = true; s.ox = e.clientX - s.x; s.oy = e.clientY - s.y; el.setPointerCapture(e.pointerId); el.classList.add('is-drag'); kick(); };
    const move = (e) => {
      if (!s.drag) return;
      const nx = e.clientX - s.ox, ny = e.clientY - s.oy;
      s.vx = (nx - s.x) * 30; s.vy = (ny - s.y) * 30;
      s.x = Math.max(-140, Math.min(140, nx)); s.y = Math.max(-20, Math.min(120, ny));
    };
    const up = () => { s.drag = false; el.classList.remove('is-drag'); kick(); };
    draw();
    if (!reduce) {
      el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
      // small intro swing
      s.vx = 220; kick();
    }
    return () => { cancelAnimationFrame(s.raf); el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); };
  }, []);

  return (
    <figure className="hero-portrait badge-wrap" ref={wrap}>
      <svg className="badge-strap" width="100%" height="100%" aria-hidden="true"><path ref={strap} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" /></svg>
      <div className="badge-card" ref={card}>
        <span className="badge-clip" aria-hidden="true" />
        <img src={facts.photo} alt={`${facts.name.en} — portrait`} width="720" height="720" loading="eager" decoding="async" draggable="false" />
        <div className="badge-meta">
          <strong>{facts.name.en.split(' ').slice(0, 2).join(' ')}</strong>
          <span className="eyebrow">Co-Founder · Magixa</span>
          <span className="eyebrow">{facts.city.en}</span>
        </div>
      </div>
    </figure>
  );
}
