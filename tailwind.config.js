/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          bg: '#0B0E14',
          surface: '#12151C',
          surface2: '#171B24',
          border: 'rgba(255,255,255,0.08)',
        },
        signal: {
          cyan: '#4DD8C0',
          violet: '#7C89FF',
          amber: '#E8B85C',
        },
        ink: {
          DEFAULT: '#E7E9EE',
          dim: '#9AA1AF',
          faint: '#666D7C',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-fade':
          'radial-gradient(circle at 20% 10%, rgba(77,216,192,0.08), transparent 40%), radial-gradient(circle at 80% 30%, rgba(124,137,255,0.07), transparent 40%)',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(77,216,192,0.25)',
        card: '0 4px 24px -8px rgba(0,0,0,0.5)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
}
