import { useInView } from '../hooks/useAnimations';
import { Monitor, Server, Cpu, Network } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend & Web',
    icon: <Monitor className="h-6 w-6" />,
    color: 'from-blue-400 to-cyan-400',
    skills: [
      { name: 'HTML', level: 90 },
      { name: 'CSS', level: 85 },
      { name: 'JavaScript', level: 80, text: 'Solid Foundation' },
      { name: 'Full-stack via AI', level: 95 },
      { name: 'React.js', level: 75 },
    ]
  },
  {
    title: 'Hardware & Systems (My Superpower)',
    icon: <Cpu className="h-6 w-6" />,
    color: 'from-purple-400 to-pink-500',
    skills: [
      { name: 'Electronics Repair', level: 95 },
      { name: 'PCB Design', level: 90 },
      { name: 'Arduino (Level 1 Cert)', level: 85 },
      { name: 'IoT', level: 80 },
      { name: 'PLC & PC Hardware', level: 85 },
    ]
  },
  {
    title: 'CS & Backend Foundations',
    icon: <Server className="h-6 w-6" />,
    color: 'from-green-400 to-emerald-500',
    skills: [
      { name: 'C / C++', level: 80 },
      { name: 'Java / Python', level: 75 },
      { name: 'PHP', level: 70 },
      { name: 'MySQL', level: 80 },
      { name: 'Data Structures', level: 85 },
    ]
  },
  {
    title: 'Academic & Networking',
    icon: <Network className="h-6 w-6" />,
    color: 'from-orange-400 to-red-500',
    skills: [
      { name: 'CCNA Intro', level: 80 },
      { name: 'Cybersecurity Basics', level: 75 },
      { name: 'Computer Architecture', level: 90 },
    ]
  }
];

export default function Skills() {
  const [ref, isVisible] = useInView({ threshold: 0.1 });

  return (
    <section id="skills" className="relative py-20 z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold md:text-4xl neon-text inline-block">Technical Arsenal</h2>
          <div className="section-line"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A comprehensive skill set bridging the gap between high-level software and low-level hardware.
          </p>
        </div>

        <div 
          ref={ref}
          className="grid gap-8 md:grid-cols-2"
        >
          {skillCategories.map((category, idx) => (
            <div 
              key={idx}
              className={`glass-card p-6 md:p-8 transition-all duration-700 delay-${idx * 200} ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} text-white shadow-lg`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">{category.title}</h3>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-slate-700 dark:text-slate-300">{skill.name}</span>
                      <span className="text-sm text-slate-500 dark:text-slate-400">{skill.text || `${skill.level}%`}</span>
                    </div>
                    <div className="skill-bar-bg">
                      <div 
                        className={`skill-bar-fill bg-gradient-to-r ${category.color}`}
                        style={{ 
                          width: isVisible ? `${skill.level}%` : '0%',
                          backgroundImage: `linear-gradient(90deg, var(--tw-gradient-stops))`,
                        }}
                      ></div>
                    </div>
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
