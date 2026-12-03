import { useTheme } from '../App';
import { useMouseParallax } from '../hooks/useAnimations';

/* ============================================
   FLOATING ORBS + TECH ICONS BACKGROUND
   Renders animated glowing orbs and floating
   programming language labels behind content.
   ============================================ */

// Tech labels that float in the background
const floatingTechs = [
  { label: 'React', x: '5%', y: '15%', size: '1.1rem', delay: '0s', color: '#61dafb' },
  { label: 'JS', x: '85%', y: '10%', size: '1.3rem', delay: '2s', color: '#f7df1e' },
  { label: 'Python', x: '90%', y: '35%', size: '1rem', delay: '4s', color: '#3776ab' },
  { label: 'C++', x: '10%', y: '45%', size: '1.2rem', delay: '1s', color: '#00599c' },
  { label: 'HTML', x: '75%', y: '55%', size: '1rem', delay: '3s', color: '#e34f26' },
  { label: 'CSS', x: '15%', y: '70%', size: '1.1rem', delay: '5s', color: '#1572b6' },
  { label: 'Java', x: '80%', y: '75%', size: '1rem', delay: '2.5s', color: '#ed8b00' },
  { label: 'PHP', x: '25%', y: '85%', size: '0.9rem', delay: '6s', color: '#777bb4' },
  { label: 'MySQL', x: '60%', y: '20%', size: '0.9rem', delay: '1.5s', color: '#4479a1' },
  { label: 'Arduino', x: '40%', y: '90%', size: '1rem', delay: '3.5s', color: '#00979d' },
  { label: 'IoT', x: '50%', y: '40%', size: '1.1rem', delay: '4.5s', color: '#00d4ff' },
  { label: 'PCB', x: '30%', y: '30%', size: '0.95rem', delay: '7s', color: '#22d3ee' },
  { label: 'CCNA', x: '70%', y: '65%', size: '0.9rem', delay: '5.5s', color: '#1ba0d8' },
  { label: 'PLC', x: '20%', y: '55%', size: '1rem', delay: '8s', color: '#a855f7' },
  { label: 'Node', x: '55%', y: '80%', size: '1rem', delay: '6.5s', color: '#68a063' },
  { label: '{ }', x: '45%', y: '12%', size: '1.5rem', delay: '0.5s', color: '#00d4ff' },
  { label: '</>', x: '92%', y: '50%', size: '1.3rem', delay: '3.2s', color: '#a855f7' },
  { label: '0x', x: '8%', y: '92%', size: '1.1rem', delay: '7.5s', color: '#ec4899' },
];

export default function BackgroundEffects() {
  const { isDark } = useTheme();
  const mouse = useMouseParallax();

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Cyber grid */}
      <div className="cyber-grid absolute inset-0" />

      {/* Large glowing orbs with mouse parallax */}
      <div
        className="floating-orb h-[500px] w-[500px] opacity-10"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(143,179,255,0.28) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(51,120,255,0.15) 0%, transparent 70%)',
          top: '10%',
          left: '15%',
          transform: `translate(${mouse.x * 20}px, ${mouse.y * 20}px)`,
          transition: 'transform 0.3s ease-out',
        }}
      />
      <div
        className="floating-orb h-[400px] w-[400px] opacity-[0.08]"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(143,179,255,0.22) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 70%)',
          top: '50%',
          right: '10%',
          animationDelay: '2s',
          transform: `translate(${mouse.x * -15}px, ${mouse.y * -15}px)`,
          transition: 'transform 0.3s ease-out',
        }}
      />
      <div
        className="floating-orb h-[350px] w-[350px] opacity-10"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(230,185,128,0.16) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(236,72,153,0.1) 0%, transparent 70%)',
          bottom: '10%',
          left: '40%',
          animationDelay: '4s',
          transform: `translate(${mouse.x * 10}px, ${mouse.y * 10}px)`,
          transition: 'transform 0.3s ease-out',
        }}
      />
      <div
        className="floating-orb h-[300px] w-[300px] opacity-10"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(143,179,255,0.16) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 70%)',
          top: '30%',
          left: '60%',
          animationDelay: '6s',
          transform: `translate(${mouse.x * -12}px, ${mouse.y * 12}px)`,
          transition: 'transform 0.3s ease-out',
        }}
      />

      {/* Floating tech icons/labels */}
      {floatingTechs.map((tech, i) => (
        <span
          key={i}
          className="tech-float-icon select-none"
          style={{
            left: tech.x,
            top: tech.y,
            fontSize: tech.size,
            color: isDark ? tech.color : `${tech.color}99`,
            animationDelay: tech.delay,
            animationDuration: `${15 + i * 2}s`,
            opacity: isDark ? 0.08 : 0.06,
          }}
        >
          {tech.label}
        </span>
      ))}

      {/* Subtle radial gradient overlay at top */}
      <div
        className="absolute inset-x-0 top-0 h-[600px]"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse at 50% 0%, rgba(0,212,255,0.08) 0%, transparent 60%)'
            : 'radial-gradient(ellipse at 50% 0%, rgba(51,120,255,0.05) 0%, transparent 60%)',
        }}
      />
    </div>
  );
}
