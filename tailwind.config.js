/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FAF8F5',
          100: '#F4EFE8',
          200: '#EAE1D5',
          300: '#D8CBB8',
        },
        sage: {
          50: '#F2F6F3',
          100: '#E2ECE5',
          200: '#C5DACB',
          300: '#9BBFA6',
          400: '#72A081',
          500: '#558265',
          600: '#426850',
          700: '#355340',
        },
        terracotta: {
          300: '#E8A582',
          400: '#DA865D',
          500: '#C66D45',
          600: '#A65532',
        },
        charcoal: {
          600: '#5C5852',
          700: '#423E39',
          800: '#2E2B27',
          900: '#1F1D1A',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Fraunces"', '"Plus Jakarta Sans"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(46, 43, 39, 0.08)',
        panel: '0 12px 36px rgba(46, 43, 39, 0.12)',
        pill: '0 4px 16px rgba(46, 43, 39, 0.14)',
      },
    },
  },
  plugins: [],
};
