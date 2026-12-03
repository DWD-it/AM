import { Download, ChevronRight, Cpu, Code2 } from 'lucide-react';
import { useInView } from '../hooks/useAnimations';

export default function Hero() {
  const [ref, isVisible] = useInView();

  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div 
          ref={ref}
          className={`glass-card p-8 md:p-12 lg:p-16 mx-auto max-w-4xl text-center transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
          }`}
        >
          {/* Subtle badge */}
          <div className="mb-6 inline-flex animate-bounce-gentle items-center gap-2 rounded-full border border-neon-blue/30 bg-neon-blue/10 px-4 py-1.5 text-sm font-medium text-neon-blue backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-blue opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-blue"></span>
            </span>
            Available for New Projects
          </div>

          <h1 className="mb-6 font-display text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="block text-slate-800 dark:text-white">Abdullah Mohammed</span>
            <span className="gradient-text mt-2 block pb-2">IT Student & Hardware-Software Architect</span>
          </h1>

          <p className="mx-auto mb-4 text-base font-medium text-slate-600 dark:text-slate-300">
            Co-Founder, <a href="https://magixa.tech/" target="_blank" rel="noreferrer" className="text-neon-blue hover:underline">Magixa</a> <span className="text-slate-400">· since Aug 2026</span>
          </p>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-600 dark:text-slate-300 sm:text-xl">
            Crafting digital experiences and engineering the hardware that runs them. Bridging the gap between code and physical circuits.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="/CV.pdf" download className="cyber-btn group flex w-full items-center justify-center gap-2 sm:w-auto">
              <Download className="h-5 w-5 transition-transform group-hover:-translate-y-1" />
              <span>Download CV</span>
            </a>
            
            <a href="#projects" className="group flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-white/20 bg-white/50 dark:bg-white/5 px-8 py-4 font-semibold backdrop-blur-sm transition-all hover:bg-white/80 dark:hover:bg-white/10 sm:w-auto">
              <span>Explore My Work</span>
              <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1 text-neon-blue" />
            </a>
          </div>

          {/* Mini highlight stats */}
          <div className="mt-16 grid grid-cols-2 gap-4 border-t border-slate-200 dark:border-white/10 pt-8 sm:grid-cols-4">
            <div className="flex flex-col items-center">
              <div className="mb-2 rounded-lg bg-neon-blue/10 p-3 text-neon-blue">
                <Code2 className="h-6 w-6" />
              </div>
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Software</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="mb-2 rounded-lg bg-neon-purple/10 p-3 text-neon-purple">
                <Cpu className="h-6 w-6" />
              </div>
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Hardware</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="mb-2 rounded-lg bg-neon-pink/10 p-3 text-neon-pink">
                <span className="font-bold text-xl">100%</span>
              </div>
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Practical Score</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="mb-2 rounded-lg bg-neon-green/10 p-3 text-neon-green">
                <span className="font-bold text-xl">95.1%</span>
              </div>
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Diploma</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
