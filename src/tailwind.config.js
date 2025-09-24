/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",   // Scan all JavaScript & TypeScript files in src
    "./public/index.html"           // Include index.html if applicable
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
