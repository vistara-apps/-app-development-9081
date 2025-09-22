/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210 40% 40%)',
        accent: 'hsl(160 60% 50%)',
        bg: 'hsl(210 30% 10%)',
        surface: 'hsl(210 30% 15%)',
        text: 'hsl(0 0% 90%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0, 0%, 0%, 0.2)',
      },
      backgroundImage: {
        'weather-gradient': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'sunny-gradient': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'cloudy-gradient': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'rainy-gradient': 'linear-gradient(135deg, #667db6 0%, #0082c8 100%)',
      }
    },
  },
  plugins: [],
}