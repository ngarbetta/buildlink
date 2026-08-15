import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        work: {
          ink: "#17212b",
          steel: "#46515d",
          line: "#d8dee5",
          amber: "#f7b731",
          green: "#2f8f5b",
          red: "#d64c3f"
        }
      },
      boxShadow: {
        panel: "0 8px 24px rgba(23,33,43,0.08)"
      }
    }
  },
  plugins: []
};

export default config;
