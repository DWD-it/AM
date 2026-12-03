import { Download, ArrowUpRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="film-grain relative flex min-h-screen items-center overflow-hidden">
      <div className="light-sweep" aria-hidden="true" />
      <div className="film-vignette absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1180px] flex-col justify-center px-6 pb-20 pt-28 sm:px-10">
        <div className="flex items-center gap-3">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--warm)] opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--warm)]" />
          </span>
          <span className="eyebrow">Available for new projects</span>
        </div>

        <h1 className="display mt-8 text-[clamp(2.9rem,8vw,6.2rem)]">
          <span className="block">Abdullah</span>
          <span className="block">Mohammed</span>
        </h1>

        <div className="mt-8 flex items-center gap-4">
          <span className="hair w-12 shrink-0 sm:w-20" />
          <p className="text-[clamp(0.95rem,1.7vw,1.2rem)] font-light tracking-[0.01em] text-[var(--muted)]">
            IT Student &amp; Hardware-Software Architect
          </p>
        </div>

        <p className="eyebrow mt-5">
          Co-Founder,{' '}
          <a
            href="https://magixa.tech/"
            target="_blank"
            rel="noreferrer"
            className="text-[var(--accent)] underline decoration-[var(--hair)] decoration-1 underline-offset-4 transition-colors hover:text-[var(--paper)]"
          >
            Magixa
          </a>{' '}
          <span className="text-[var(--muted)]">· since Aug 2026</span>
        </p>

        <p className="mt-7 max-w-[46ch] text-[0.98rem] leading-relaxed text-[var(--muted)]">
          Crafting digital experiences and engineering the hardware that runs them. Bridging the gap
          between code and physical circuits.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a href="/CV.pdf" download className="btn-solid group">
            <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            <span>Download CV</span>
          </a>
          <a href="#projects" className="btn-ghost group">
            <span>Explore my work</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-[var(--hair)] pt-7 sm:grid-cols-4">
          {[
            { value: 'Software', label: 'Web & apps' },
            { value: 'Hardware', label: 'Circuits & IoT' },
            { value: '100%', label: 'Practical score' },
            { value: '95.1%', label: 'Electronics diploma' },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="display text-lg tracking-tight text-[var(--paper)] sm:text-xl">{stat.value}</dt>
              <dd className="eyebrow mt-1.5">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="pointer-events-none absolute bottom-8 right-6 z-10 hidden items-center gap-3 lg:flex">
        <span className="scroll-cue eyebrow text-[0.6rem]">Scroll</span>
        <span className="h-14 w-px bg-[var(--hair)]" />
      </div>
    </section>
  );
}
