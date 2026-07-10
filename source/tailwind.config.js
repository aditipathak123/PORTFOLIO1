/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#08111f',
        frost: '#f6fbff',
        mint: {
          DEFAULT: '#38d996',
          300: '#83efc3',
          400: '#38d996',
          500: '#18b979',
        },
        cyan: {
          DEFAULT: '#27d3ff',
          200: '#a5ecff',
          300: '#67ddff',
          400: '#27d3ff',
          500: '#12bde8',
          600: '#0797bc',
          700: '#087996',
        },
        berry: {
          DEFAULT: '#d85cf6',
          300: '#eca7ff',
          400: '#d85cf6',
          500: '#b832d4',
        },
        amber: {
          DEFAULT: '#f2b84b',
          300: '#ffd98a',
          400: '#f2b84b',
          500: '#d99419',
        },
      },
      boxShadow: {
        glow: '0 0 44px rgba(39, 211, 255, 0.18)',
        card: '0 22px 70px rgba(6, 15, 28, 0.14)',
      },
      backgroundImage: {
        'mesh-dark':
          'radial-gradient(circle at 18% 20%, rgba(39,211,255,.16), transparent 32%), radial-gradient(circle at 82% 12%, rgba(216,92,246,.16), transparent 30%), radial-gradient(circle at 64% 82%, rgba(56,217,150,.14), transparent 34%)',
        'mesh-light':
          'radial-gradient(circle at 16% 18%, rgba(39,211,255,.18), transparent 34%), radial-gradient(circle at 84% 16%, rgba(216,92,246,.14), transparent 30%), radial-gradient(circle at 70% 84%, rgba(56,217,150,.17), transparent 32%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -14px, 0)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.8s linear infinite',
      },
    },
  },
  plugins: [],
};
