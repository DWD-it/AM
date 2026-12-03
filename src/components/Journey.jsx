import { GraduationCap, Cpu, Award, Users, Youtube } from 'lucide-react';
import { journey } from '../data/content';
import Chapter from './Chapter';

const icons = [GraduationCap, Cpu, Award, Users, Youtube];

export default function Journey() {
  return (
    <section id="journey" className="section band">
      <div className="shell">
        <div className="split">
          <div className="chapter-col">
            <Chapter
              n="03"
              label="Education & journey"
              title="From the bench to the browser."
            />
          </div>

          <div className="chapter-body">
            <ol className="timeline">
              {journey.map((item, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <li className="reveal" key={item.title} style={{ '--i': Math.min(i, 4) }}>
                    <span className="tl-icon"><Icon size={18} /></span>
                    <div className="panel tl-card">
                      <div className="tl-head">
                        <div className="tl-head-left">
                          <span className="tl-step">{String(i + 1).padStart(2, '0')}</span>
                          <h3>{item.title}</h3>
                        </div>
                        <span className="tl-period">{item.period}</span>
                      </div>
                      <div className="tl-place">{item.place}</div>
                      <p className="tl-text">{item.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
