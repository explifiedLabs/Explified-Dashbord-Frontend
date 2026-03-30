/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f4ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6c5ce7',
          600: '#5b4cdb',
          700: '#4c3dc7',
          800: '#3f32a3',
          900: '#352a82',
        },
        accent: {
          teal: '#00cec9',
          green: '#00b894',
          blue: '#74b9ff',
          red: '#ff7675',
          pink: '#fd79a8',
        },
        dark: {
          bg: '#000000',
          card: '#000000',
          border: '#2d3142',
          text: '#e4e6eb',
          muted: '#8b8fa3',
        },
      },
    },
  },
  plugins: [],
};
