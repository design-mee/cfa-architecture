import type { Config } from "tailwindcss";
import daisyui from "daisyui";
import defaultTheme from "tailwindcss/defaultTheme";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        sans: ["montserrat", "sans-serif", ...defaultTheme.fontFamily.sans],
        heading: ["the-seasons", "serif"],
      },
    },
  },
  plugins: [daisyui],
} satisfies Config;
