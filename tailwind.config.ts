import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        coral: "#FF6B6B",
        ocean: "#4ECDC4",
        sunshine: "#FFE66D",
        lavender: "#A78BFA",
        flamingo: "#F472B6",
        sky: "#38BDF8",
        mint: "#34D399",
        tangerine: "#FB923C",
      },
    },
  },
  plugins: [],
};

export default config;
