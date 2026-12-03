import { GraduationCap, Cpu, Youtube, ArrowUpRight } from 'lucide-react';
import { facts } from '../data/content';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="shell">
        <div className="section-head">
          <p className="eyebrow">About</p>
          <h2 className="section-title">Software that runs on real hardware.</h2>
        </div>

        <div className="two-col">
          <div className="panel" style={{ padding: 28 }}>
            <div className="prose">
              <p>
                I am a third-year <strong>IT student at Borg El Arab Technological University</strong>,
                working at the intersection of software development and electronics. I do not just
                write code, I understand the physical hardware that executes it.
              </p>
              <p>
                With an <strong>electronics diploma at 95.17%</strong> and a{' '}
                <strong>100% score in practical university exams</strong>, I build the bridge between
                the digital and the physical: PCB work, microcontrollers, PLC and PC hardware on one
                side, React interfaces and full web platforms on the other.
              </p>
              <p>
                I co-founded <strong>Magixa</strong>, a small team of four developers building
                websites, apps and tools, and I teach what I learn on YouTube in Arabic.
              </p>
            </div>

            <div className="fact-grid">
              <div className="fact-cell">
                <div className="k">Studying</div>
                <div className="v">IT · 3rd year</div>
              </div>
              <div className="fact-cell">
                <div className="k">University</div>
                <div className="v">Borg El Arab Technological</div>
              </div>
              <div className="fact-cell">
                <div className="k">Electronics diploma</div>
                <div className="v">95.17%</div>
              </div>
              <div className="fact-cell">
                <div className="k">Practical exams</div>
                <div className="v">100%</div>
              </div>
            </div>
          </div>

          <div className="panel" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <span className="eyebrow">Teaching</span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', margin: 0, letterSpacing: '-0.02em' }}>
              اتعلم تكنولوجيا ببساطه
            </h3>
            <p style={{ color: 'var(--muted)', margin: 0 }}>
              A YouTube channel where I break down programming and hardware into simple Arabic
              lessons: HTML, Python, Linux and electronics, explained with whiteboard animation.
            </p>
            <p className="eyebrow" style={{ margin: '4px 0 0' }}>Arabic · programming &amp; hardware · whiteboard explainers</p>
            <a className="btn" href={facts.youtube} target="_blank" rel="noreferrer" style={{ alignSelf: 'flex-start', marginTop: 4 }}>
              <Youtube size={16} /> Visit the channel <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
