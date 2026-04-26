/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#06141C",
          900: "#0B1F2A",
          800: "#102A38",
          700: "#163A4D",
        },
        forest: {
          900: "#0E3B2E",
          700: "#155F46",
        },
        graphite: "#1A1A1A",
        cyan: {
          accent: "#00C2B8",
        },
        brand: {
          blue: "#1E6FE0",
          deep: "#0A4FB0",
          green: "#7BC142",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Manrope", "Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hero-grad":
          "linear-gradient(135deg, rgba(11,31,42,0.85) 0%, rgba(10,79,176,0.55) 60%, rgba(0,194,184,0.35) 100%)",
        "section-dark":
          "linear-gradient(180deg, #06141C 0%, #0B1F2A 100%)",
        "section-blue":
          "linear-gradient(135deg, #0A4FB0 0%, #1E6FE0 100%)",
        "section-green":
          "linear-gradient(180deg, #0E3B2E 0%, #155F46 100%)",
      },
      boxShadow: {
        glow: "0 10px 40px -10px rgba(0,194,184,0.35)",
        card: "0 20px 50px -20px rgba(0,0,0,0.5)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
