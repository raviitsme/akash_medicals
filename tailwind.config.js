/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        emeraldBrand: {
          50: '#eefaf4',
          100: '#d6f2e3',
          200: '#b0e5cb',
          300: '#7cd2ab',
          400: '#45b786',
          500: '#1f9968',
          600: '#0f7a52',
          700: '#086342',
          800: '#064f35',
          900: '#05402c',
          950: '#022419',
        },
        amberBanner: {
          50: '#fffbeb',
          100: '#fef3c7',
          800: '#78350f',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(6, 79, 53, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85)',
        glassLg: '0 20px 60px rgba(6, 79, 53, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
        emeraldGlow: '0 12px 32px rgba(8, 99, 66, 0.25)',
      },
    },
  },
  plugins: [],
};
