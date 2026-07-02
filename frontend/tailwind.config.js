/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#262626",
        line: "#dbdbdb",
        canvas: "#fafafa",
        accent: "#0095f6",
        danger: "#ed4956",
      },
      fontFamily: {
        display: ["'Grand Hotel'", "cursive"],
        body: [
          "-apple-system",
          "BlinkMacSystemFont",
          "'Segoe UI'",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
