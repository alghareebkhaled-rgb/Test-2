/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0A0E27',
          900: '#0F1C3F',
          800: '#151C3D',
          700: '#1E2D5A',
          600: '#2D3F6E',
        },
        brand: {
          blue:   '#4F8EF7',
          teal:   '#34D399',
          purple: '#A78BFA',
          amber:  '#F59E0B',
          gold:   '#FFD700',
          red:    '#EF4444',
        },
      },
      animation: {
        'pop-in':    'popIn 0.3s ease-out',
        'fade-up':   'fadeUp 0.5s ease-out',
        'pulse-glow':'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        popIn: {
          '0%':   { transform: 'scale(0.6)', opacity: '0' },
          '100%': { transform: 'scale(1)',   opacity: '1' },
        },
        fadeUp: {
          '0%':   { transform: 'translateY(24px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',     opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 12px rgba(79,142,247,0.4)' },
          '50%':      { boxShadow: '0 0 28px rgba(79,142,247,0.8)' },
        },
      },
    },
  },
  plugins: [],
};
