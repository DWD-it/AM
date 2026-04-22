import { useState, useEffect } from 'react';
import { useTheme } from '../App';

/* ============================================
   SCROLL PROGRESS INDICATOR
   A thin gradient bar at the top of the page
   that fills as the user scrolls down.
   ============================================ */
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const { isDark } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = (window.scrollY / totalHeight) * 100;
      setProgress(Math.min(currentProgress, 100));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 z-[100] h-1 w-full">
      <div
        className="h-full transition-all duration-150 ease-out"
        style={{
          width: `${progress}%`,
          background: isDark
            ? 'linear-gradient(90deg, #00d4ff, #a855f7, #ec4899)'
            : 'linear-gradient(90deg, #3378ff, #a855f7, #ec4899)',
          boxShadow: isDark
            ? '0 0 15px rgba(0,212,255,0.5), 0 0 30px rgba(168,85,247,0.3)'
            : '0 0 10px rgba(51,120,255,0.3)',
        }}
      />
    </div>
  );
}
