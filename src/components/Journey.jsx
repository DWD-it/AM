import { useInView } from '../hooks/useAnimations';
import { GraduationCap, Cpu, Award, Youtube, Users, FileText } from 'lucide-react';

const items = [
  {
    icon: <GraduationCap className="h-5 w-5" />,
    color: 'text-neon-blue bg-neon-blue/10',
    title: 'IT Student',
    place: 'Borg El Arab Technological University',
    period: '2024 - 2028 (3rd year)',
    text: 'Studying Information Technology: programming, data structures, computer architecture and networking basics.',
  },
  {
    icon: <Cpu className="h-5 w-5" />,
    color: 'text-neon-purple bg-neon-purple/10',
    title: 'Electronics Diploma, 95.17%',
    place: 'Technical Institute of Science and Technology',
    period: 'Completed',
    text: 'Digital electronics, optoelectronics, power electronics, microcontrollers, PLC and fault finding with the multimeter. Certificates of appreciation in electronics.',
  },
  {
    icon: <Award className="h-5 w-5" />,
    color: 'text-neon-pink bg-neon-pink/10',
    title: 'Arduino Level 1 Certificate',
    place: 'University course',
    period: 'Certified',
    text: 'Hands-on Arduino and IoT work, plus a 100% score in practical university exams.',
  },
  {
    icon: <Users className="h-5 w-5" />,
    color: 'text-neon-green bg-neon-green/10',
    title: 'Co-Founder, Magixa',
    place: 'Web and software team',
    period: 'Since Aug 2026',
    text: 'Co-founded a small team of four developers that builds websites, apps and tools.',
  },
  {
    icon: <Youtube className="h-5 w-5" />,
    color: 'text-red-500 bg-red-500/10',
    title: 'Tech Educator on YouTube',
    place: 'اتعلم تكنولوجيا ببساطه',
    period: 'Ongoing',
    text: 'Simple Arabic tutorials on HTML, Python, Linux and hardware, with whiteboard-animation explainers.',
  },
];

export default function Journey() {
  const [ref, isVisible] = useInView({ threshold: 0.1 });

  return (
    <section id="journey" className="relative py-20 z-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold md:text-4xl neon-text inline-block">Education & Journey</h2>
          <div className="section-line"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            From the electronics bench to full websites: where I studied, what I built and what I teach.
          </p>
        </div>

        <ol ref={ref} className="relative space-y-6 border-s border-slate-300 dark:border-white/10 ps-6 sm:ps-8">
          {items.map((item, idx) => (
            <li
              key={item.title}
              className={`relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${idx * 120}ms` }}
            >
              <span className={`absolute -start-[2.9rem] sm:-start-[3.4rem] top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 backdrop-blur ${item.color}`}>
                {item.icon}
              </span>
              <div className="glass-card p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white">{item.title}</h3>
                  <span className="text-xs font-mono text-neon-blue">{item.period}</span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">{item.place}</p>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 text-center">
          <a href="/CV.pdf" download className="inline-flex items-center gap-2 text-neon-blue hover:underline font-medium">
            <FileText className="h-4 w-4" /> Download the full CV (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
