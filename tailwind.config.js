/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Hello Honey"', 'cursive', 'serif'],
        sans: ['"Hello Honey"', 'cursive', 'serif'],
      },
      colors: {
        amber: {
          50: '#fffbf0',
          100: '#fef3e2',
          200: '#fde4ba',
          300: '#fcd586',
          400: '#f9c13d',
          500: '#f5a623',
          600: '#d67e22',
          700: '#b8621b',
          800: '#8b4513',
          900: '#6b3410',
        },
        sage: {
          50: '#f8faf8',
          100: '#f0f4f1',
          200: '#dce5e0',
          300: '#c8d6cf',
          400: '#a8bfb0',
          500: '#8fa89a',
          600: '#6d9080',
          700: '#5a7a6d',
          800: '#476458',
          900: '#384e47',
        },
        mint: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#9be9b9',
          400: '#7ddba3',
          500: '#5ecc8b',
          600: '#4ade80',
          700: '#22c55e',
          800: '#16a34a',
          900: '#15803d',
        },
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
    },
  },
  plugins: [],
};
