import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0B185E",
        indigoBrand: "#283593",
        cream: "#FAF6F2",
        lavender: "#EAE6F8",
      },
    },
  },
  plugins: [],
};
export default config;
