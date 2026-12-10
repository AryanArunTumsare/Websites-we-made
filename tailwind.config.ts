import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        nocturne: "#17131F",
        midnight: "#20273A",
        wine: "#3B202B",
        antique: "#B99B67",
        champagne: "#D6C39B",
        bronze: "#8B624A",
        pewter: "#A6A7AA",
        ivory: "#F0ECE3",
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
        garamond: ["var(--font-garamond)", "Georgia", "serif"],
        highcrest: ["var(--font-highcrest)", "Georgia", "serif"],
        ranade: ["var(--font-ranade)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      maxWidth: {
        editorial: "var(--container-max)",
        measure: "58ch",
      },
      spacing: {
        nav: "var(--nav-h)",
        section: "var(--section-space)",
        gutter: "var(--gutter)",
      },
    },
  },
  plugins: [],
};

export default config;
