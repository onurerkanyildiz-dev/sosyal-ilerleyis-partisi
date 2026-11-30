import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0F2A3A",
        coral: "#E2553B",
        cream: "#F7F4EE",
        text: "#14212B",
        muted: "#4A5660",
        info: "#12506B",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "14px",
      },
      boxShadow: {
        soft: "0 12px 40px rgba(15, 42, 58, 0.08)",
        lift: "0 20px 50px rgba(15, 42, 58, 0.14)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(3%, -2%, 0) scale(1.05)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-up-delay": "fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.14s both",
        "fade-up-delay-2": "fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.28s both",
        "fade-in": "fade-in 1s ease-out both",
        drift: "drift 20s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
