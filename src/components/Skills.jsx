import { skills } from '../data/content';
import Chapter from './Chapter';

export default function Skills() {
  return (
    <section id="skills" className="section band band-alt">
      <div className="shell">
        <div className="split">
          <div className="chapter-col">
            <Chapter
              n="04"
              label="Skills"
              title="What I work with."
            />
          </div>

          <div className="chapter-body">
            <div className="skill-groups">
              {skills.map((group, gi) => (
                <div className="panel skill-group reveal" key={group.title} style={{ '--i': gi }}>
                  <div className="skill-group-head">
                    <h3>{group.title}</h3>
                    <span className="count">{String(group.items.length).padStart(2, '0')}</span>
                  </div>
                  <div className="skill-list">
                    {group.items.map((s) => (
                      <div key={s.name}>
                        <div className="skill-line">
                          <span>{s.name}</span>
                          <span className="skill-pct">{s.level}%</span>
                        </div>
                        <div className="bar"><span style={{ width: `${s.level}%` }} /></div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
