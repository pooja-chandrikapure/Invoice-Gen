import colors from "tailwindcss/colors";

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // colors: {
      //   indigo: colors.indigo, // restores the full indigo palette
      // },
    },
  },
  plugins: [],
}
