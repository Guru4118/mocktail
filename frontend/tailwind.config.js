/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",       // Adjust if you use a different folder structure
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        'noice': "url('/images/noise.png')", // points to public/images/noise.png
      },
      colors: {
        primary: '#FF6B81',    // example custom color
        secondary: '#4A90E2',  // example secondary color
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // example custom font
      },
    },
  },
  plugins: [],
}
