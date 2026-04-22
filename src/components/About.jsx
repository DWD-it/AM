import { useInView } from '../hooks/useAnimations';
import { Youtube, GraduationCap, Award, Zap } from 'lucide-react';

export default function About() {
  const [ref, isVisible] = useInView({ threshold: 0.2 });

  return (
    <section id="about" className="relative py-20 z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold md:text-4xl neon-text inline-block">About Me</h2>
          <div className="section-line"></div>
        </div>

        <div 
          ref={ref}
          className={`grid gap-8 lg:grid-cols-2 items-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Left column: Text */}
          <div className="glass-card p-8 order-2 lg:order-1">
            <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-white">
              Self-Taught Creator & Engineer
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
              I am a 2nd-year IT Student at Borg El Arab Technological University. My passion lies at the intersection of software development and electronics. I don't just write code; I understand the physical hardware that executes it.
            </p>
            <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
              As an Electronics Expert (95.17% Diploma), I build the bridge between the digital and physical worlds. I pride myself on achieving a <span className="font-bold text-neon-blue">100% score in practical university exams</span>, reflecting my hands-on capability.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-neon-blue/10 rounded-lg text-neon-blue">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 dark:text-white">IT Student</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Borg El Arab Tech University</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-neon-purple/10 rounded-lg text-neon-purple">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 dark:text-white">Electronics Expert</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">95.17% Diploma Score</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: YouTube highlight */}
          <div className="order-1 lg:order-2">
            <div className="glass-card p-1 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="glass-card bg-slate-900/50 p-8 h-full flex flex-col items-center justify-center text-center relative z-10">
                <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mb-6 animate-glow-pulse">
                  <Youtube className="h-10 w-10 text-red-500" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-white">اتعلم تكنولوجيا ببساطه</h3>
                <p className="text-slate-300 mb-6">
                  Content Creator & Tech Educator. I break down complex programming and hardware concepts into simple, understandable videos for the Arab world.
                </p>
                <a 
                  href="https://youtube.com/@abdullah_mohammed_aly?si=BU025koptf4ZEtYL" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 hover:bg-red-700 text-white font-medium transition-colors"
                >
                  <Zap className="h-4 w-4" />
                  Visit Channel
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
