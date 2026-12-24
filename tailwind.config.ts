import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F5F2EB",
        charcoal: "#252525",
        beige: "#D8CEBE",
        taupe: "#A89C8B",
        champagne: "#C6AD82",
      },
    },
  },
  plugins: [],
};

export default config;
