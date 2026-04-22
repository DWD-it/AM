/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cyber: {
          700: '#1d4ed8',
          dark: '#030712',
          deeper: '#010409',
          card: 'rgba(255, 255, 255, 0.03)',
          border: 'rgba(255, 255, 255, 0.08)',
        },
        neon: {
          emerald: '#10b981',
          blue: '#0ea5e9',
          cyan: '#06b6d4',
          indigo: '#6366f1',
          purple: '#8b5cf6',
          pink: '#ec4899',
          green: '#22c55e',
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-outfit)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      backgroundImage: {
        'mesh-1': 'radial-gradient(at 40% 20%, hsla(198,90%,54%,0.15) 0px, transparent 50%)',
        'mesh-2': 'radial-gradient(at 80% 0%, hsla(252,90%,60%,0.15) 0px, transparent 50%)',
        'mesh-3': 'radial-gradient(at 0% 50%, hsla(160,90%,40%,0.15) 0px, transparent 50%)',
      },
      animation: {
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'pulse-glow': 'pulse-glow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '1', filter: 'brightness(1)' },
          '50%': { opacity: '.6', filter: 'brightness(1.5)' },
        }
      }
    },
  },
  plugins: [],
}
