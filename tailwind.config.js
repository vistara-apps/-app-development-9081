/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 40%, 40%)',
        accent: 'hsl(160, 60%, 50%)',
        surface: 'hsl(210, 30%, 15%)',
        background: 'hsl(210, 30%, 10%)',
        text: 'hsl(0, 0%, 90%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0, 0%, 0%, 0.2)',
      },
    },
  },
  plugins: [],
}