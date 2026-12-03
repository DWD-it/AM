import { ArrowUpRight, Download } from 'lucide-react';
import { facts, stats } from '../data/content';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="shell">
        <p className="eyebrow" style={{ marginBottom: 26 }}>
          Available for new projects · {facts.city.en}
        </p>

        <h1 className="display hero-name">
          Abdullah
          <br />
          <span className="last">Mohammed Ali Hassan</span>
        </h1>

        <div style={{ marginTop: 30, maxWidth: 720 }}>
          <p className="hero-role">
            Web developer &amp; hardware engineer. Co-founder at{' '}
            <a href={facts.magixa} target="_blank" rel="noreferrer" style={{ color: 'var(--accent)' }}>Magixa</a>.
          </p>
          <p className="hero-ar" dir="rtl">
            عبدالله محمد علي حسن — مطور مواقع ومهندس إلكترونيات في الإسكندرية، مصر
          </p>
          <p style={{ color: 'var(--muted)', marginTop: 18, maxWidth: 620 }}>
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

        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
