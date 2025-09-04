import type { Config } from "tailwindcss"

const config: Config = {
  darkMode:  "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}", // <- your non-src components folder
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
export default config
