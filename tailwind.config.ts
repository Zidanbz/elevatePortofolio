import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        sand: "#e7e2d4",
        cream: "#f6f2e8",
        olive: {
          900: "#4f4d36",
          800: "#5d5a40",
          700: "#746f52",
          200: "#cbc6b5"
        },
        blush: "#f0c3be",
        ink: "#55513d"
      },
      boxShadow: {
        float: "0 24px 50px rgba(79, 77, 54, 0.22)",
        soft: "0 12px 30px rgba(79, 77, 54, 0.14)"
      },
      borderRadius: {
        shell: "2.25rem",
        pill: "999px"
      },
      fontFamily: {
        serif: [
          "\"Cormorant Garamond\"",
          "Georgia",
          "serif"
        ],
        sans: [
          "\"Manrope\"",
          "ui-sans-serif",
          "system-ui",
          "sans-serif"
        ]
      },
      backgroundImage: {
        noise:
          "radial-gradient(circle at top, rgba(255,255,255,0.38), transparent 45%), radial-gradient(circle at bottom right, rgba(98, 96, 67, 0.12), transparent 30%)"
      }
    }
  },
  plugins: []
};

export default config;
