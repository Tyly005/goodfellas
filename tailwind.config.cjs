/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#ffffff',
          light: '#d4d4d8',
          muted: 'rgba(255,255,255,0.18)',
        },
        cream: '#101010',
        'warm-white': '#050505',
        charcoal: '#050505',
        mid: '#a1a1aa',
        stone: '#71717a',
        'light-stone': '#d4d4d8',
        ink: {
          950: '#0b1220',
          900: '#111827',
          800: '#1f2937',
        },
        sand: {
          50: '#f8f4ed',
          100: '#f2e9db',
          200: '#e6d3b8',
        },
        copper: {
          500: '#d07b44',
          600: '#b96534',
        },
      },
      boxShadow: {
        soft: '0 20px 60px rgba(11, 18, 32, 0.12)',
        glow: '0 0 0 1px rgba(208, 123, 68, 0.18), 0 20px 50px rgba(208, 123, 68, 0.14)',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        widest2: '0.22em',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(circle at top left, rgba(255,255,255,0.08), transparent 30%), radial-gradient(circle at 85% 10%, rgba(255,255,255,0.12), transparent 24%), linear-gradient(180deg, #090909 0%, #000000 100%)',
      },
    },
  },
  plugins: [],
};
