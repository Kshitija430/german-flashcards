/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: {
          50: '#FBF8F2',
          100: '#F5F1E8',
          200: '#EBE5D4',
          300: '#D9CFB6',
        },
        ink: {
          900: '#13120E',
          800: '#1E1C17',
          700: '#2C2A23',
          600: '#3F3C33',
          500: '#5E5B51',
          400: '#85817B',
        },
        amber: {
          soft: '#E6B860',
          base: '#C58A2E',
          deep: '#8F5E14',
        },
        sage: {
          base: '#6B8E5A',
          deep: '#4A6B3D',
        },
        rust: {
          base: '#C25A3C',
          deep: '#8E3B21',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(20,18,14,0.04), 0 8px 28px -8px rgba(20,18,14,0.10)',
        'card-dark': '0 1px 2px rgba(0,0,0,0.2), 0 10px 32px -6px rgba(0,0,0,0.4)',
        soft: '0 2px 10px rgba(20,18,14,0.06)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        slideUp: {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
