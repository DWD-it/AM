import { skills } from '../data/content';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="shell">
        <div className="section-head">
          <p className="eyebrow">Skills</p>
          <h2 className="section-title">What I work with.</h2>
        </div>

        <div className="skill-groups">
          {skills.map((group) => (
            <div className="panel skill-group reveal" key={group.title}>
              <div className="skill-group-head">
                <h3>{group.title}</h3>
                <span className="count">{String(group.items.length).padStart(2, '0')}</span>
              </div>
              <div style={{ display: 'grid', gap: 14 }}>
                {group.items.map((s) => (
                  <div key={s.name}>
                    <div className="skill-line">
                      <span>{s.name}</span>
                      <span style={{ color: 'var(--muted)', fontFamily: 'var(--font-mono)', fontSize: 11 }}>{s.level}%</span>
                    </div>
                    <div className="bar"><span style={{ width: `${s.level}%` }} /></div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
