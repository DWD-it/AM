import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, MonitorSmartphone } from 'lucide-react';
import { useTheme } from '../App';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Journey', href: '#journey' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled 
          ? 'glass-card border-x-0 border-t-0 rounded-none shadow-lg' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#home" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple p-0.5">
                <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-cyber-deeper dark:bg-cyber-deeper bg-white">
                  <span className="bg-gradient-to-br from-neon-blue to-neon-purple bg-clip-text text-xl font-bold text-transparent">
                    A
                  </span>
                </div>
              </div>
              <span className="hidden font-display text-lg font-bold tracking-wider sm:block">
                ABDULLAH
              </span>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="group relative text-sm font-medium transition-colors hover:text-neon-blue"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-neon-blue transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
              
              <button
                onClick={toggleTheme}
                className="rounded-full p-2 transition-colors hover:bg-white/10 dark:hover:bg-white/10"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun className="h-5 w-5 text-neon-blue" /> : <Moon className="h-5 w-5 text-cyber-600" />}
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-4">
             <button
                onClick={toggleTheme}
                className="rounded-full p-2 transition-colors hover:bg-white/10 dark:hover:bg-white/10"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun className="h-5 w-5 text-neon-blue" /> : <Moon className="h-5 w-5 text-cyber-600" />}
              </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/10 hover:text-white focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100 glass-card rounded-none border-x-0 border-b-0' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block rounded-md px-3 py-2 text-base font-medium hover:bg-white/10 hover:text-neon-blue"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
