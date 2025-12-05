/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        green: "#4BB543",
        primary: "#D00000",
        secondary: "#070A52",
        grey: "#A8A8A8",
        "dark-grey": "#4C4C4C",
      },
    },
  },
  plugins: [],
};
