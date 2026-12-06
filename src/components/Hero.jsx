import { useEffect, useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { facts, stats } from '../data/content';
import Counter from './Counter';

export default function Hero() {
  const [ready, setReady] = useState(false);
  const hasPhoto = Boolean(facts.photo);

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 80);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <section id="top" className={`hero ${ready ? 'ready' : ''} ${hasPhoto ? 'has-photo' : ''}`}>
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-ghost">ABDULLAH</span>
        <span className="hero-vignette" />
      </div>

      <div className="shell hero-inner">
        <div className="hero-grid">
          <div className="hero-main">
            <p className="eyebrow hero-kicker">
              Available for new projects · {facts.city.en}
            </p>

            <h1 className="display hero-name">
              <span className="mask"><span>Abdallah</span></span>
              <span className="mask"><span className="last">Mohamed Ali</span></span>
              <span className="hero-name-ar" dir="rtl" lang="ar">عبدالله محمد علي حسن</span>
            </h1>

            <div className="hero-copy">
              <p className="hero-role">
                Founder of{' '}
                <a href={facts.magixa} target="_blank" rel="noreferrer" className="hero-magixa">Magixa</a>
                {' '}&amp; Full-Stack Developer. Web developer &amp; hardware engineer.
              </p>
              <p className="hero-ar" dir="rtl">
                عبدالله محمد علي حسن — مطور مواقع ومهندس إلكترونيات في الإسكندرية، مصر
              </p>
              <p className="hero-lede">
                I build the software and I understand the hardware it runs on: web platforms, learning
                systems and electronics work, from the circuit bench to the interface.
              </p>
            </div>

            <div className="hero-actions">
              <a className="btn btn-solid" href="#work">
                See the work <ArrowUpRight size={17} />
              </a>
              <a className="btn" href={facts.cv} download>
                Download CV <Download size={16} />
              </a>
            </div>

            <a className="hero-cue" href="#doors" aria-label="Scroll to the four doors">
              <span className="hero-cue-line" aria-hidden="true" />
              <span className="eyebrow">Scroll</span>
            </a>
          </div>

          {/* Portrait slot. Drop a photo at /portrait.jpg and set facts.photo to fill it. */}
          {hasPhoto ? (
            <figure className="hero-portrait">
              <img
                src={facts.photo}
                alt={`${facts.name.en} — portrait`}
                width="1200"
                height="1200"
                loading="eager"
                decoding="async"
              />
              <figcaption className="eyebrow">{facts.city.en}</figcaption>
            </figure>
          ) : null}
        </div>
      </div>

      <div className="hero-rail">
        <div className="shell rail-inner">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-num"><Counter value={s.num} /></div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
