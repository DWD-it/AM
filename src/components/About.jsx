import { Youtube, ArrowUpRight } from 'lucide-react';
import { facts } from '../data/content';
import Chapter from './Chapter';

export default function About() {
  return (
    <section id="about" className="section band band-alt">
      <div className="shell">
        <div className="split">
          <div className="chapter-col">
            <Chapter
              n="02"
              label="About"
              title="Software that runs on real hardware."
            />
          </div>

          <div className="chapter-body">
            <div className="panel about-panel reveal">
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

            <div className="panel teaching-panel reveal">
              <div>
                <span className="eyebrow">Teaching</span>
                <h3 className="teaching-title" dir="rtl">اتعلم تكنولوجيا ببساطه</h3>
              </div>
              <p className="teaching-text">
                A YouTube channel where I break down programming and hardware into simple Arabic
                lessons: HTML, Python, Linux and electronics, explained with whiteboard animation.
              </p>
              <p className="eyebrow teaching-meta">Arabic · programming &amp; hardware · whiteboard explainers</p>
              <a className="btn" href={facts.youtube} target="_blank" rel="noreferrer">
                <Youtube size={16} /> Visit the channel <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
