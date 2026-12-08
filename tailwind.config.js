/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fadeInUp': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'bar-fill': {
          from: { width: '0%' },
          to: { width: 'var(--bar-width)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        'fadeInUp': 'fadeInUp 0.7s ease-out both',
        'bar-fill': 'bar-fill 1s ease-out both',
      },
      boxShadow: {
        glow: '0 0 0 4px rgba(99,102,241,0.18), 0 0 40px rgba(99,102,241,0.25)',
      },
    },
  },
  plugins: [],
};
