import { Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-cyber-dark/50 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold tracking-wider text-slate-800 dark:text-white">
              ABDULLAH
            </span>
            <span className="text-slate-400">|</span>
            <span className="text-sm text-slate-600 dark:text-slate-400">
              Hardware-Software Architect
            </span>
          </div>

          <div className="text-center md:text-right">
            <p className="flex items-center justify-center gap-1 text-sm text-slate-600 dark:text-slate-400 md:justify-end">
              Built with <Heart className="h-4 w-4 text-neon-pink animate-pulse" /> using React & Tailwind
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-500">
              &copy; {currentYear} Abdullah Mohammed. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
