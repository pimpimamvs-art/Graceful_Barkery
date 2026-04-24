/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      colors: {
        // Premium cream background
        cream: {
          50: '#FDFBF7',
          100: '#FAF7F2',
        },
        // Refined sage palette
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
        // Softer mint for backgrounds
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
        // Distinctive emerald for CTAs
        emerald: {
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
        },
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'lift': '0 10px 40px -10px rgba(0, 0, 0, 0.15)',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
      },
    },
  },
  plugins: [],
};
