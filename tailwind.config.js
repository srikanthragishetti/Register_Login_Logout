/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'auth-gradient': 'linear-gradient(to bottom right, #7c3aed, #e95aa1ff, #de5353ff)',
      }
    },
  },
  plugins: [],
}

