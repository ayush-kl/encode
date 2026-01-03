/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        calm: {
          50: '#fafaf8',
          100: '#f5f5f1',
          200: '#ede8e0',
          300: '#e0d8cc',
          400: '#c4b5a0',
          500: '#a89478',
          600: '#8b7660',
          700: '#6b5d4f',
          800: '#4a4238',
          900: '#2d2722',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        xs: '0.5rem',
        sm: '1rem',
        md: '1.5rem',
        lg: '2rem',
        xl: '3rem',
        '2xl': '4rem',
      }
    },
  },
  plugins: [],
}
