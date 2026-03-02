/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'war-red': '#dc2626',
        'war-orange': '#ea580c',
        'war-yellow': '#ca8a04',
        'safe-green': '#16a34a',
        'gold': '#d4a017',
        'oil-dark': '#1e3a5f',
      },
    },
  },
  plugins: [],
}
