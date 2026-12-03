import { projects } from '../data/content';

/**
 * Full-bleed credits strip. A slow horizontal run of the project names,
 * the way a reel opens. Pauses on hover, stops entirely under reduced motion.
 */
export default function Marquee() {
  const items = projects.map((p) => p.title);
  const row = [...items, ...items];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((title, i) => (
          <span className="marquee-item" key={`${title}-${i}`}>{title}</span>
        ))}
      </div>
    </div>
  );
}
