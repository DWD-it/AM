import { ArrowUpRight } from 'lucide-react';
import { doors } from '../data/doors';
import Marquee from './Marquee';

/**
 * Four doors. Each one opens a side of the same person: the web work, the bench,
 * the team, the road here. A door is a real link, so it still works without JS;
 * with JS it sets the Work filter before it scrolls.
 */
export default function Doors({ onOpen }) {
  return (
    <section id="doors" className="doors" aria-label="Four doors">
      <div className="doors-head shell">
        <p className="eyebrow">Four doors · pick one</p>
        <p className="doors-lede">Each one opens a different side of the same work.</p>
      </div>

      <div className="doors-row">
        {doors.map((door, i) => (
          <a
            key={door.id}
            className="door reveal"
            style={{ '--i': i }}
            href={door.target}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey) return;
              e.preventDefault();
              onOpen(door);
            }}
          >
            <span className="door-num">{door.n}</span>
            <span className="door-title">{door.title}</span>
            <span className="door-line">{door.line}</span>
            <span className="door-foot">
              <span className="door-meta">{door.meta}</span>
              <span className="door-arrow" aria-hidden="true"><ArrowUpRight size={16} /></span>
            </span>
            <span className="door-seam" aria-hidden="true" />
          </a>
        ))}
      </div>

      <Marquee />
    </section>
  );
}
