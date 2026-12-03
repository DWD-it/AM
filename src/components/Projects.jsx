import { ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../data/content';

export default function Projects() {
  return (
    <section id="work" className="section">
      <div className="shell">
        <div className="section-head">
          <p className="eyebrow">Selected work · {projects.length} live projects</p>
          <h2 className="section-title">Things I built and still run.</h2>
          <p className="section-lede">
            Every card links to the live site. These are the current builds, not mockups.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <article className="card reveal" key={p.title}>
              <a className="card-media" href={p.link} target="_blank" rel="noreferrer" aria-label={`${p.title} — open live site`}>
                <img
                  src={p.shot}
                  alt={`${p.title} — live site screenshot`}
                  width="1200"
                  height="750"
                  loading={i < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </a>
              <div className="card-body">
                <span className="card-index">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="card-title">{p.title}</h3>
                <p className="card-text" dir="auto">{p.description}</p>
                <div className="card-tags">
                  {p.tags.map((t) => (
                    <span className="chip" key={t}>{t}</span>
                  ))}
                </div>
                <div className="card-links">
                  <a className="card-link" href={p.link} target="_blank" rel="noreferrer">
                    Live site <ArrowUpRight size={15} />
                  </a>
                  {p.source && (
                    <a className="card-link" href={p.source} target="_blank" rel="noreferrer">
                      <Github size={15} /> Source
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
