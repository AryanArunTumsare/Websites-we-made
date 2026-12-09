import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#07080B",
        graphite: "#0E1118",
        carbon: "#121620",
        alabaster: "#F6F5F1",
        stone: "#ECEAE3",
        ink: "#101216",
        slate: "#575E6C",
        offwhite: "#F5F6F8",
        silver: "#8E96A6",
        chrome: "#E4E8F0",
        cobalt: {
          DEFAULT: "#2563EB",
          bright: "#6BA2FF",
          deep: "#1D4ED8",
        },
        surface: "var(--bg)",
        "surface-raised": "var(--bg-raised)",
        panel: "var(--bg-panel)",
        foreground: "var(--fg)",
        muted: "var(--muted)",
        faint: "var(--faint)",
        hairline: "var(--line)",
        accent: "var(--accent)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      maxWidth: {
        editorial: "var(--container-max)",
        measure: "56ch",
      },
      spacing: {
        nav: "var(--nav-h)",
        section: "var(--section-space)",
        gutter: "var(--gutter)",
      },
      borderRadius: {
        pill: "9999px",
        glass: "var(--radius-glass)",
        sheet: "var(--radius-sheet)",
      },
    },
  },
  plugins: [],
};

export default config;
