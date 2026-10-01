import type { Config } from "tailwindcss";

// Colours are defined once as RGB channels in src/app/globals.css and exposed
// here as named tokens, so `bg-gold/20`-style opacity modifiers work.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: token("ink"),
        stage: token("stage"),
        smoke: token("smoke"),
        parchment: token("parchment"),
        gold: {
          DEFAULT: token("gold"),
          soft: token("gold-soft"),
          deep: token("gold-deep"),
        },
        navy: token("navy"),
        ember: token("ember"),
        bone: token("bone"),
        ash: token("ash"),
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        label: ["var(--font-label)", "Georgia", "serif"],
        body: ["var(--font-body)", "Georgia", "serif"],
      },
      fontSize: {
        display: ["clamp(2.75rem, 6.5vw, 5.5rem)", { lineHeight: "1.02", letterSpacing: "-0.01em" }],
        h1: ["clamp(2.25rem, 4.6vw, 3.75rem)", { lineHeight: "1.08", letterSpacing: "-0.005em" }],
        h2: ["clamp(1.875rem, 3.2vw, 2.75rem)", { lineHeight: "1.12" }],
        h3: ["clamp(1.5rem, 2.2vw, 1.875rem)", { lineHeight: "1.2" }],
        lead: ["clamp(1.1875rem, 1.5vw, 1.375rem)", { lineHeight: "1.55" }],
        body: ["1.0625rem", { lineHeight: "1.65" }],
        "body-lg": ["1.125rem", { lineHeight: "1.65" }],
        small: ["0.9375rem", { lineHeight: "1.55" }],
        label: ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.28em" }],
      },
      maxWidth: {
        prose: "68ch",
        site: "80rem",
      },
      spacing: {
        section: "clamp(4.5rem, 10vw, 9rem)",
        gutter: "clamp(1.25rem, 4vw, 3rem)",
      },
      boxShadow: {
        cover: "0 1px 0 rgb(255 255 255 / 0.06) inset, 0 18px 40px -12px rgb(0 0 0 / 0.85), 0 4px 10px rgb(0 0 0 / 0.5)",
        glow: "0 0 0 1px rgb(var(--gold) / 0.55), 0 0 36px -4px rgb(var(--gold-soft) / 0.35)",
      },
      transitionTimingFunction: {
        stage: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1" },
          "42%": { opacity: "0.92" },
          "44%": { opacity: "0.78" },
          "46%": { opacity: "0.95" },
          "71%": { opacity: "0.88" },
        },
      },
      animation: {
        flicker: "flicker 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
