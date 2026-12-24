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
            },
            colors: {
                ink: "#1B1226",
                sun: "#FFC24B",
                sunset: "#F0602F",
                dusk: "#5E2660",
                night: "#12143F",
                noon: "#52B4EE",
                dawn: "#FFC3A6",
            },
        },
    },
    plugins: [],
};

export default config;
