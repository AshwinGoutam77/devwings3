import React from "react";
import type { LucideIcon } from "lucide-react";
import { ActionButton } from "./ui/Button";

type InlineCTAProps = {
  icon: LucideIcon;
  title: string;
  text: string;
  label: string;
  slug?: string;
  dark?: boolean;
  className?: string;
};

/** Slim call-to-action strip that closes a section (light or dark green). */
export default function InlineCTA({ icon: Icon, title, text, label, slug = "/contact", dark = false, className = "" }: InlineCTAProps) {
  return (
    <div
      className={`relative isolate flex flex-col gap-5 overflow-hidden rounded-2xl px-6 py-5 sm:px-7 md:flex-row md:items-center md:justify-between ${
        dark
          ? "bg-gradient-to-r from-[#0f2a17] via-[#14381d] to-[#1d5a1f] text-white"
          : "border border-primary/15 bg-primary/[0.07]"
      } ${className}`}
    >
      {dark && (
        <svg aria-hidden className="pointer-events-none absolute -right-10 top-0 -z-10 h-full w-2/3 opacity-60" viewBox="0 0 600 120" preserveAspectRatio="none">
          <path d="M0,120 C180,110 300,60 600,0 L600,120 Z" fill="url(#ictaG)" />
          <defs>
            <linearGradient id="ictaG" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#c2f440" stopOpacity="0" />
              <stop offset="1" stopColor="#c2f440" stopOpacity="0.35" />
            </linearGradient>
          </defs>
        </svg>
      )}
      <div className="flex items-center gap-4">
        <span
          className={`hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:flex ${
            dark ? "bg-white/10 text-lime-bg ring-1 ring-white/15" : "bg-white text-primary ring-1 ring-primary/15"
          }`}
        >
          <Icon className="h-5 w-5" strokeWidth={1.8} />
        </span>
        <span aria-hidden className={`hidden h-10 w-px sm:block ${dark ? "bg-white/20" : "bg-primary/20"}`} />
        <div>
          <p className={`card-title ${dark ? "text-white" : "text-ink"}`}>{title}</p>
          <p className={`mt-0.5 card-description ${dark ? "text-white/75" : "text-slate-600"}`}>{text}</p>
        </div>
      </div>
      <div className="shrink-0">
        <ActionButton slug={slug}>{label}</ActionButton>
      </div>
    </div>
  );
}
