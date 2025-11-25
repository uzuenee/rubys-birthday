import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                quicksand: ["var(--font-quicksand)"],
                inter: ["var(--font-inter)"],
            },
            colors: {
                rose: {
                    100: "#FFF0F5", // Lavender Blush (Background start)
                    200: "#FFE4E1", // Misty Rose (Background end)
                    300: "#E8A5B4", // Rose
                    400: "#FFB6C1", // Light Pink
                    500: "#FFC0CB", // Pink
                },
                deepPink: "#D97193",
                softGold: "#FFD700",
                cream: "#FFF8F3",
                lavender: "#E6D7FF",
            },
        },
    },
    plugins: [],
};
export default config;
