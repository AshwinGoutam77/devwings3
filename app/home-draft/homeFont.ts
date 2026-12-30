import localFont from "next/font/local";

/* Geist (SIL Open Font License), the copy already in this project. Used by the homepage draft only. */
const geist = localFont({ src: "../fonts/Geist.woff2", weight: "100 900", variable: "--f-geist", display: "swap" });
export const homeFont = geist.variable;
