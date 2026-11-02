import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ["var(--font-body)", "system-ui", "sans-serif"],
                display: ["var(--font-display)", "Impact", "sans-serif"],
                mono: ["var(--font-mono)", "monospace"],
            },
            colors: {
                ink: "#0B0B09",
                coal: "#161612",
                line: "#2E2E28",
                paper: "#F3F0E7",
                muted: "#ABA99F",
                taxi: "#FFD000",
            },
        },
    },
    plugins: [],
};

export default config;
