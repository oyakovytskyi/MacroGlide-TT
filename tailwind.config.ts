import { heroui } from "@heroui/react";
import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
        "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            colors: {
                'chat-active': '#0C3A62',
                'chat-bg-start': '#1B1B1C',
                'chat-bg-end': '#202021',
                'chat-hover': '#282828',
            },
            fontSize: {
                'sidebar-title': ['18px', { lineHeight: '100%', fontWeight: '600' }],
                'sidebar-placeholder': ['12px', { lineHeight: '100%', fontWeight: '400' }],
                'item-name': ['13px', { lineHeight: '100%', fontWeight: '500' }],
                'item-message': ['12px', { lineHeight: '100%', fontWeight: '400' }],
                'header-title': ['16px', { lineHeight: '100%', fontWeight: '500' }],
            },
        },
    },
    darkMode: "class",
    plugins: [heroui()],
};

export default config;
