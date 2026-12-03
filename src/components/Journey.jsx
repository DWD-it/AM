import { GraduationCap, Cpu, Award, Users, Youtube } from 'lucide-react';
import { journey } from '../data/content';

const icons = [GraduationCap, Cpu, Award, Users, Youtube];

export default function Journey() {
  return (
    <section id="journey" className="section">
      <div className="shell">
        <div className="section-head">
          <p className="eyebrow">Education & journey</p>
          <h2 className="section-title">From the bench to the browser.</h2>
        </div>

        <ol className="timeline">
          {journey.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <li className="reveal" key={item.title}>
                <span className="tl-icon"><Icon size={18} /></span>
                <div className="panel" style={{ padding: 20 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'baseline', justifyContent: 'space-between' }}>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', margin: 0 }}>{item.title}</h3>
                    <span className="tl-period">{item.period}</span>
                  </div>
                  <div style={{ color: 'var(--muted)', fontSize: 13.5, margin: '4px 0 8px' }}>{item.place}</div>
                  <p style={{ color: 'var(--ink-soft)', margin: 0, fontSize: 14.5 }}>{item.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
