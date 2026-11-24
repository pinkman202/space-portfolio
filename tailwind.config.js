/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2c67ed',
          50: '#eef4ff',
          100: '#d9e5ff',
          200: '#bcd0fe',
          300: '#8eb3fd',
          400: '#588dfa',
          500: '#2c67ed',
          600: '#1b4bd4',
          700: '#153ab0',
          800: '#17328e',
          900: '#182d73',
          glow: 'rgba(44, 103, 237, 0.65)',
        },
        cosmic: {
          darkest: '#030712',
          dark: '#050816',
          card: '#0a0f24',
          cardBorder: '#1e293b',
          borderGlow: 'rgba(44, 103, 237, 0.3)',
          cyan: '#38bdf8',
          purple: '#8b5cf6',
        }
      },
      boxShadow: {
        'glow-sm': '0 0 15px rgba(44, 103, 237, 0.35)',
        'glow-md': '0 0 25px rgba(44, 103, 237, 0.5)',
        'glow-lg': '0 0 45px rgba(44, 103, 237, 0.65)',
        'glow-cyan': '0 0 25px rgba(56, 189, 248, 0.45)',
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 15px rgba(44, 103, 237, 0.4)' },
          '50%': { boxShadow: '0 0 35px rgba(44, 103, 237, 0.8)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        }
      }
    },
  },
  plugins: [],
}
