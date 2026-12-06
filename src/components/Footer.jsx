import { facts } from '../data/content';

const socials = [
  { name: 'GitHub', href: facts.github },
  { name: 'LinkedIn', href: facts.linkedin },
  { name: 'YouTube', href: facts.youtube },
  { name: 'Behance', href: facts.behance },
  { name: 'Wellfound', href: facts.wellfound },
  { name: 'Magixa', href: facts.magixa },
  { name: 'About', href: '/about' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <span>© {new Date().getFullYear()} {facts.name.en}</span>
        <nav aria-label="Profiles" style={{ display: 'flex', flexWrap: 'wrap', gap: 18 }}>
          {socials.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noreferrer me">{s.name}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
