import localFont from "next/font/local";

/* Rethink Sans and Hanken Grotesk, SIL Open Font License (fonts/OFL.txt). Loaded by the two draft pages only. */
const display = localFont({ src: "./fonts/RethinkSans.woff2", weight: "400 800", variable: "--f-display", display: "swap" });
const body = localFont({ src: "./fonts/HankenGrotesk.woff2", weight: "100 900", variable: "--f-body", display: "swap" });
export const fonts = `${display.variable} ${body.variable}`;
