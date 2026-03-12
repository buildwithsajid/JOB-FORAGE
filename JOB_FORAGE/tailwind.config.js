/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          light: '#f3f4f6', 
          dark: '#111827'
        },
        card: {
          light: 'rgba(255, 255, 255, 0.7)',
          dark: 'rgba(31, 41, 55, 0.7)'
        },
        primary: {
          DEFAULT: '#3b82f6',
          dark: '#2563eb'
        }
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        neumorphic: 'inset 2px 2px 5px #babecc, inset -5px -5px 10px #ffffff',
        'neumorphic-dark': 'inset 2px 2px 5px #0a0e17, inset -5px -5px 10px #182231'
      },
    },
  },
  plugins: [],
}
