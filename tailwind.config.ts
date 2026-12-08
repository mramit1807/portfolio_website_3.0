import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-elevated": "var(--surface-elevated)",
        text: "var(--text)",
        muted: "var(--text-muted)",
        accent: "var(--accent)",
        "accent-soft": "var(--accent-soft)",
        border: "var(--border)",
      },
      fontFamily: {
        sans: ["var(--font-ibm-plex)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
      },
      spacing: {
        "space-1": "var(--space-1)",
        "space-2": "var(--space-2)",
        "space-4": "var(--space-4)",
        "space-6": "var(--space-6)",
        "space-8": "var(--space-8)",
        "space-12": "var(--space-12)",
        "space-16": "var(--space-16)",
      },
      borderRadius: {
        card: "1.25rem",
      },
      boxShadow: {
        float:
          "0 20px 50px -15px rgba(0, 0, 0, 0.85), 0 0 36px -12px rgba(224, 122, 71, 0.12)",
        "float-hover":
          "0 28px 64px -16px rgba(0, 0, 0, 0.92), 0 0 48px -10px rgba(224, 122, 71, 0.22)",
      },
      transitionTimingFunction: {
        settle: "var(--ease-settle)",
      },
    },
  },
  plugins: [],
};

export default config;
