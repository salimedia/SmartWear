/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#14B8A6',
          light: '#0891B2',
        },
        secondary: {
          DEFAULT: '#3B82F6',
        },
      },
      screens: {
        'mobile': '375px',
      },
    },
  },
  plugins: [],
}

