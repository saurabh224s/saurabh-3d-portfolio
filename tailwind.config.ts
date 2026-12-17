import type { Config } from "tailwindcss";
const config:Config={content:["./app/**/*.{js,ts,jsx,tsx,mdx}","./components/**/*.{js,ts,jsx,tsx,mdx}"],theme:{extend:{colors:{ink:"#070812",electric:"#7776ff",violet:"#b47aff"},fontFamily:{sans:["DM Sans","sans-serif"],display:["Manrope","sans-serif"]}}},plugins:[]};
export default config;
