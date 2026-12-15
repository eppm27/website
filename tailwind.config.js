/** @type {import('tailwindcss').Config} */
// Specimen lab palette: Gram stain colours on agar.
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        display: ["Bagel Fat One", "system-ui", "sans-serif"],
        hand: ["Gaegu", "cursive"],
      },
      colors: {
        stain: "#4B2BD8",
        ink: "#1E1240",
        agar: "#FFF1E8",
        safranin: "#FF7BAC",
        iodine: "#FFD23F",
        lilac: "#E9E3FF",
        rose: "#C2185B",
      },
    },
  },
  plugins: [],
};
