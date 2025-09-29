/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        xiaomi: {
          orange: '#ff6900',
          red: '#ff6900',
          dark: '#1a1a1a',
          gray: '#f5f5f5'
        }
      },
      fontFamily: {
        'xiaomi': ['Roboto', 'Arial', 'sans-serif']
      }
    },
  },
  plugins: [],
}
