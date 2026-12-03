import { useState, useEffect, createContext, useContext } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Journey from './components/Journey';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundEffects from './components/BackgroundEffects';
import ScrollProgress from './components/ScrollProgress';

/* ============================================
   THEME CONTEXT — Light / Dark Mode
   ============================================ */
export const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

function App() {
  const [isDark, setIsDark] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize theme from localStorage or default to dark
  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light') {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    } else {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
    // Trigger load animation
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  const toggleTheme = () => {
    setIsDark(prev => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('portfolio-theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('portfolio-theme', 'light');
      }
      return next;
    });
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      <div className={`relative min-h-screen overflow-x-hidden transition-colors duration-700 ${
        isDark 
          ? 'bg-cyber-deeper text-white' 
          : 'bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20 text-slate-900'
      }`}>
        {/* Noise texture overlay */}
        <div className="noise-overlay" />
        
        {/* Animated background elements */}
        <BackgroundEffects />

        {/* Scroll progress bar */}
        <ScrollProgress />

        {/* Navigation */}
        <Navbar />

        {/* Main content */}
        <main className={`transition-all duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <Hero />
          <About />
          <Journey />
          <Skills />
          <Projects />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
