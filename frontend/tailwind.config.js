/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "var(--brand, #5B3DF5)",
          soft: "var(--brand-soft, #EEEBFF)",
          hover: "#492DE0",
          dark: "#8B7BFF",
        },
        accent: {
          DEFAULT: "var(--accent, #FF8A00)",
          hover: "#E57C00",
          soft: "#FFF3E6",
        },
        ink: {
          DEFAULT: "var(--ink, #14121F)",
          muted: "var(--muted, #5D5A70)",
          light: "#F4F3FA",
        },
        canvas: {
          DEFAULT: "var(--canvas, #FAF8F5)",
          dark: "#0C0B12",
        },
        surface: {
          DEFAULT: "var(--surface, #FFFFFF)",
          card: "#FFFFFF",
          dark: "#16141F",
        },
        whatsapp: "#25D366",
        success: "#16A34A",
        warning: "#D97706",
        danger: "#DC2626",
      },
      fontFamily: {
        heading: ["Outfit", "sans-serif"],
        body: ["Inter", "sans-serif"],
        telugu: ["Noto Sans Telugu", "sans-serif"],
      },
      borderRadius: {
        card: "20px",
        pill: "9999px",
      },
      boxShadow: {
        soft: "0 4px 24px -2px rgba(20, 18, 31, 0.06)",
        card: "0 8px 32px -4px rgba(20, 18, 31, 0.08)",
        floating: "0 16px 48px -8px rgba(91, 61, 245, 0.16)",
        glow: "0 0 24px 2px rgba(255, 138, 0, 0.3)",
      },
    },
  },
  plugins: [],
}
