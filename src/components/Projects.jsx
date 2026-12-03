import { ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../data/content';
import { doorOf } from '../data/doors';
import Chapter from './Chapter';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'magixa', label: 'Magixa' },
];

export default function Projects({ filter = 'all', onFilter }) {
  const shown = filter === 'all' ? projects : projects.filter((p) => doorOf(p.title) === filter);

  return (
    <section id="work" className="section band">
      <div className="shell">
        <div className="split">
          <div className="chapter-col">
            <Chapter
              n="01"
              label="Selected work"
              title="Things I built and still run."
              lede={`${projects.length} live projects. Every card links to the running site, not a mockup.`}
            />
          </div>

          <div className="chapter-body">
            <div className="filter-row" role="group" aria-label="Filter projects">
              {filters.map((f) => {
                const count = f.id === 'all'
                  ? projects.length
                  : projects.filter((p) => doorOf(p.title) === f.id).length;
                return (
                  <button
                    key={f.id}
                    type="button"
                    className={`filter-chip ${filter === f.id ? 'on' : ''}`}
                    aria-pressed={filter === f.id}
                    onClick={() => onFilter(f.id)}
                  >
                    {f.label} <span className="filter-count">{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="projects-grid">
              {shown.map((p, i) => (
                <article
                  className={`card reveal ${i === 0 && filter === 'all' ? 'card-lead' : ''}`}
                  key={p.title}
                  style={{ '--i': i % 2 }}
                >
                  <a className="card-media" href={p.link} target="_blank" rel="noreferrer" aria-label={`${p.title} — open live site`}>
                    <img
                      src={p.shot}
                      alt={`${p.title} — live site screenshot`}
                      width="1200"
                      height="750"
                      loading={i < 3 ? 'eager' : 'lazy'}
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
        </div>
      </div>
    </section>
  );
}
