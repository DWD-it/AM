import { useEffect, useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Doors from './components/Doors';
import Projects from './components/Projects';
import About from './components/About';
import Journey from './components/Journey';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

const STORAGE_KEY = 'am-theme';

function initialTheme() {
  if (typeof window === 'undefined') return 'dark';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export default function App() {
  const [theme, setTheme] = useState(initialTheme);
  const [workFilter, setWorkFilter] = useState('all');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try { window.localStorage.setItem(STORAGE_KEY, theme); } catch (e) { /* private mode */ }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#08090b' : '#f6f4ef');
  }, [theme]);

  // A door sets the Work filter, then walks you to where that side lives.
  const openDoor = (door) => {
    setWorkFilter(door.filter || 'all');
    const target = document.querySelector(door.target);
    if (!target) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const top = target.getBoundingClientRect().top + window.scrollY - 56;
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
    window.history.replaceState(null, '', door.target);
  };

  // Reveal on scroll, with a stagger index carried on each element.
  useEffect(() => {
    const items = Array.from(document.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    items.forEach((el) => io.observe(el));
    const fallback = window.setTimeout(() => items.forEach((el) => el.classList.add('in')), 3000);
    return () => { io.disconnect(); window.clearTimeout(fallback); };
  }, []);

  // One scroll listener drives the progress rail and the hero drift.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;
    let raf = 0;
    let last = -1;

    const paint = () => {
      raf = 0;
      const y = window.scrollY;
      const max = Math.max(1, document.body.scrollHeight - window.innerHeight);
      root.style.setProperty('--progress', Math.min(1, y / max).toFixed(4));
      if (!reduce && y < window.innerHeight * 1.2) {
        const drift = Math.min(y, 900);
        if (Math.abs(drift - last) > 1) {
          root.style.setProperty('--drift', drift.toFixed(0));
          last = drift;
        }
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };
    paint();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="progress" aria-hidden="true"><span /></div>
      <Nav theme={theme} toggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main>
        <Hero />
        <Doors onOpen={openDoor} />
        <Projects filter={workFilter} onFilter={setWorkFilter} />
        <About />
        <Journey />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
