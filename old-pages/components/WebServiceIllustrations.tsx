import { useId, type ComponentType } from "react";

export type IllustrationProps = { className?: string };
export type Illustration = ComponentType<IllustrationProps>;

/*
 * Every green in these illustrations comes from the --color-primary theme
 * variable (#367f23). Lighter shades are blended from it with
 * color-mix(), so changing the variable recolours all the artwork.
 * Colours are set through style (not fill="...") because SVG presentation
 * attributes do not resolve var().
 */
const P = "var(--color-primary)";
const tint = (pct: number) => `color-mix(in srgb, ${P} ${pct}%, #fff)`;

export const WebsiteDevArt: Illustration = ({ className }) => {
  const u = useId().replace(/:/g, "");
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="10 -14 200 184" className={className} aria-hidden="true" focusable="false">
      <defs>
      <linearGradient id={`${u}pts1`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="1" style={{ stopColor: "#fff" }} />
      <stop offset="1" stopOpacity="1" style={{ stopColor: tint(14) }} />
      </linearGradient>
      <linearGradient id={`${u}pss1`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="0.75" style={{ stopColor: tint(58) }} />
      <stop offset="1" stopOpacity="0.9" style={{ stopColor: tint(73) }} />
      </linearGradient>
      <linearGradient id={`${u}cts1`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="1" style={{ stopColor: tint(19) }} />
      <stop offset="1" stopOpacity="1" style={{ stopColor: tint(54) }} />
      </linearGradient>
      <linearGradient id={`${u}cls1`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="0.95" style={{ stopColor: tint(61) }} />
      <stop offset="1" stopOpacity="0.95" style={{ stopColor: P }} />
      </linearGradient>
      <linearGradient id={`${u}crs1`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="0.95" style={{ stopColor: tint(46) }} />
      <stop offset="1" stopOpacity="0.95" style={{ stopColor: tint(87) }} />
      </linearGradient>
      <filter id={`${u}bs1`} x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="7" />
      </filter>
      </defs>
      <path transform="translate(0 14)" d="M100 79Q110 74 120 79L174 106Q184 112 174 118L120 145Q110 150 100 145L46 118Q36 112 46 106Z" opacity=".35" filter={`url(#${u}bs1)`} style={{ fill: tint(42) }} />
      <path transform="translate(0 10)" d="M100 79Q110 74 120 79L174 106Q184 112 174 118L120 145Q110 150 100 145L46 118Q36 112 46 106Z" fill={`url(#${u}pss1)`} />
      <path transform="translate(0 0)" d="M100 79Q110 74 120 79L174 106Q184 112 174 118L120 145Q110 150 100 145L46 118Q36 112 46 106Z" fill={`url(#${u}pts1)`} style={{ stroke: tint(22) }} />
      <rect x="48" y="18" width="124" height="90" rx="10" fill={`url(#${u}crs1)`} strokeWidth="2" strokeLinejoin="round" style={{ stroke: tint(9) }} />
      <rect x="56" y="26" width="108" height="74" rx="6" style={{ fill: tint(3) }} />
      <rect x="68" y="38" width="66" height="8" rx="4" style={{ fill: P }} />
      <rect x="68" y="54" width="84" height="5" rx="2" style={{ fill: tint(26) }} />
      <rect x="68" y="65" width="66" height="5" rx="2" style={{ fill: tint(26) }} />
      <rect x="68" y="79" width="46" height="13" rx="6" fill={`url(#${u}cls1)`} />
      <path d="M34 108H186L176 122H44Z" fill={`url(#${u}cls1)`} strokeWidth="2" strokeLinejoin="round" style={{ stroke: tint(9) }} />
      <path transform="translate(108 82)" d="M0 0L0 34L9 26L15 40L23 36L17 23L29 23Z" strokeWidth="3" strokeLinejoin="round" style={{ fill: P, stroke: "#fff" }} />
    </svg>
  );
};

export const EcommerceArt: Illustration = ({ className }) => {
  const u = useId().replace(/:/g, "");
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="10 -14 200 184" className={className} aria-hidden="true" focusable="false">
      <defs>
      <linearGradient id={`${u}pts2`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="1" style={{ stopColor: "#fff" }} />
      <stop offset="1" stopOpacity="1" style={{ stopColor: tint(14) }} />
      </linearGradient>
      <linearGradient id={`${u}pss2`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="0.75" style={{ stopColor: tint(58) }} />
      <stop offset="1" stopOpacity="0.9" style={{ stopColor: tint(73) }} />
      </linearGradient>
      <linearGradient id={`${u}cts2`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="1" style={{ stopColor: tint(19) }} />
      <stop offset="1" stopOpacity="1" style={{ stopColor: tint(54) }} />
      </linearGradient>
      <linearGradient id={`${u}cls2`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="0.95" style={{ stopColor: tint(61) }} />
      <stop offset="1" stopOpacity="0.95" style={{ stopColor: P }} />
      </linearGradient>
      <linearGradient id={`${u}crs2`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="0.95" style={{ stopColor: tint(46) }} />
      <stop offset="1" stopOpacity="0.95" style={{ stopColor: tint(87) }} />
      </linearGradient>
      <filter id={`${u}bs2`} x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="7" />
      </filter>
      </defs>
      <path transform="translate(0 14)" d="M100 79Q110 74 120 79L174 106Q184 112 174 118L120 145Q110 150 100 145L46 118Q36 112 46 106Z" opacity=".35" filter={`url(#${u}bs2)`} style={{ fill: tint(42) }} />
      <path transform="translate(0 10)" d="M100 79Q110 74 120 79L174 106Q184 112 174 118L120 145Q110 150 100 145L46 118Q36 112 46 106Z" fill={`url(#${u}pss2)`} />
      <path transform="translate(0 0)" d="M100 79Q110 74 120 79L174 106Q184 112 174 118L120 145Q110 150 100 145L46 118Q36 112 46 106Z" fill={`url(#${u}pts2)`} style={{ stroke: tint(22) }} />
      <rect x="58" y="52" width="104" height="70" rx="8" fill={`url(#${u}cts2)`} strokeWidth="2" strokeLinejoin="round" style={{ stroke: tint(9) }} />
      <rect x="52" y="14" width="116" height="18" rx="6" fill={`url(#${u}crs2)`} strokeWidth="2" strokeLinejoin="round" style={{ stroke: tint(9) }} />
      <path d="M50 30H74V54a12 12 0 01-24 0Z" fill={`url(#${u}cls2)`} strokeWidth="2" strokeLinejoin="round" style={{ stroke: tint(9) }} />
      <path d="M74 30H98V54a12 12 0 01-24 0Z" strokeWidth="2" strokeLinejoin="round" style={{ fill: tint(19), stroke: tint(9) }} />
      <path d="M98 30H122V54a12 12 0 01-24 0Z" fill={`url(#${u}cls2)`} strokeWidth="2" strokeLinejoin="round" style={{ stroke: tint(9) }} />
      <path d="M122 30H146V54a12 12 0 01-24 0Z" strokeWidth="2" strokeLinejoin="round" style={{ fill: tint(19), stroke: tint(9) }} />
      <path d="M146 30H170V54a12 12 0 01-24 0Z" fill={`url(#${u}cls2)`} strokeWidth="2" strokeLinejoin="round" style={{ stroke: tint(9) }} />
      <rect x="72" y="80" width="32" height="42" rx="5" style={{ fill: P }} />
      <rect x="116" y="80" width="34" height="26" rx="5" style={{ fill: tint(3) }} />
      <circle cx="97" cy="102" r="3" style={{ fill: "#fff" }} />
      <path d="M123 93h20" strokeWidth="4" strokeLinecap="round" style={{ stroke: tint(72) }} />
    </svg>
  );
};

export const LandingPageArt: Illustration = ({ className }) => {
  const u = useId().replace(/:/g, "");
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="10 -14 200 184" className={className} aria-hidden="true" focusable="false">
      <defs>
      <linearGradient id={`${u}pts3`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="1" style={{ stopColor: "#fff" }} />
      <stop offset="1" stopOpacity="1" style={{ stopColor: tint(14) }} />
      </linearGradient>
      <linearGradient id={`${u}pss3`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="0.75" style={{ stopColor: tint(58) }} />
      <stop offset="1" stopOpacity="0.9" style={{ stopColor: tint(73) }} />
      </linearGradient>
      <linearGradient id={`${u}cts3`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="1" style={{ stopColor: tint(19) }} />
      <stop offset="1" stopOpacity="1" style={{ stopColor: tint(54) }} />
      </linearGradient>
      <linearGradient id={`${u}cls3`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="0.95" style={{ stopColor: tint(61) }} />
      <stop offset="1" stopOpacity="0.95" style={{ stopColor: P }} />
      </linearGradient>
      <linearGradient id={`${u}crs3`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="0.95" style={{ stopColor: tint(46) }} />
      <stop offset="1" stopOpacity="0.95" style={{ stopColor: tint(87) }} />
      </linearGradient>
      <filter id={`${u}bs3`} x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="7" />
      </filter>
      </defs>
      <path transform="translate(0 14)" d="M100 79Q110 74 120 79L174 106Q184 112 174 118L120 145Q110 150 100 145L46 118Q36 112 46 106Z" opacity=".35" filter={`url(#${u}bs3)`} style={{ fill: tint(42) }} />
      <path transform="translate(0 10)" d="M100 79Q110 74 120 79L174 106Q184 112 174 118L120 145Q110 150 100 145L46 118Q36 112 46 106Z" fill={`url(#${u}pss3)`} />
      <path transform="translate(0 0)" d="M100 79Q110 74 120 79L174 106Q184 112 174 118L120 145Q110 150 100 145L46 118Q36 112 46 106Z" fill={`url(#${u}pts3)`} style={{ stroke: tint(22) }} />
      <circle cx="102" cy="68" r="54" fill={`url(#${u}crs3)`} strokeWidth="2" strokeLinejoin="round" style={{ stroke: tint(9) }} />
      <circle cx="102" cy="68" r="39" style={{ fill: tint(3) }} />
      <circle cx="102" cy="68" r="25" fill={`url(#${u}cls3)`} />
      <circle cx="102" cy="68" r="10" style={{ fill: "#fff" }} />
      <path d="M102 68L162 18" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" style={{ stroke: P }} />
      <path d="M102 68l5-17 11 13Z" style={{ fill: P }} />
      <path d="M153 26l-2-19 14-10 1 17 17 2-12 13Z" strokeWidth="2" style={{ fill: P, stroke: "#fff" }} />
    </svg>
  );
};

export const UiUxArt: Illustration = ({ className }) => {
  const u = useId().replace(/:/g, "");
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="10 -14 200 184" className={className} aria-hidden="true" focusable="false">
      <defs>
      <linearGradient id={`${u}pts4`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="1" style={{ stopColor: "#fff" }} />
      <stop offset="1" stopOpacity="1" style={{ stopColor: tint(14) }} />
      </linearGradient>
      <linearGradient id={`${u}pss4`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="0.75" style={{ stopColor: tint(58) }} />
      <stop offset="1" stopOpacity="0.9" style={{ stopColor: tint(73) }} />
      </linearGradient>
      <linearGradient id={`${u}cts4`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="1" style={{ stopColor: tint(19) }} />
      <stop offset="1" stopOpacity="1" style={{ stopColor: tint(54) }} />
      </linearGradient>
      <linearGradient id={`${u}cls4`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="0.95" style={{ stopColor: tint(61) }} />
      <stop offset="1" stopOpacity="0.95" style={{ stopColor: P }} />
      </linearGradient>
      <linearGradient id={`${u}crs4`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="0.95" style={{ stopColor: tint(46) }} />
      <stop offset="1" stopOpacity="0.95" style={{ stopColor: tint(87) }} />
      </linearGradient>
      <filter id={`${u}bs4`} x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="7" />
      </filter>
      </defs>
      <path transform="translate(0 14)" d="M100 79Q110 74 120 79L174 106Q184 112 174 118L120 145Q110 150 100 145L46 118Q36 112 46 106Z" opacity=".35" filter={`url(#${u}bs4)`} style={{ fill: tint(42) }} />
      <path transform="translate(0 10)" d="M100 79Q110 74 120 79L174 106Q184 112 174 118L120 145Q110 150 100 145L46 118Q36 112 46 106Z" fill={`url(#${u}pss4)`} />
      <path transform="translate(0 0)" d="M100 79Q110 74 120 79L174 106Q184 112 174 118L120 145Q110 150 100 145L46 118Q36 112 46 106Z" fill={`url(#${u}pts4)`} style={{ stroke: tint(22) }} />
      <path d="M110 30V56M62 80V56H158V80" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" style={{ stroke: P }} />
      <rect x="82" y="2" width="56" height="34" rx="9" fill={`url(#${u}cls4)`} strokeWidth="2" strokeLinejoin="round" style={{ stroke: tint(9) }} />
      <circle cx="110" cy="19" r="7" style={{ fill: "#fff" }} />
      <rect x="38" y="76" width="48" height="42" rx="9" fill={`url(#${u}cts4)`} strokeWidth="2" strokeLinejoin="round" style={{ stroke: tint(9) }} />
      <rect x="48" y="88" width="28" height="5" rx="2" style={{ fill: P }} />
      <rect x="48" y="100" width="20" height="5" rx="2" style={{ fill: tint(72) }} />
      <rect x="86" y="76" width="48" height="42" rx="9" fill={`url(#${u}cts4)`} strokeWidth="2" strokeLinejoin="round" style={{ stroke: tint(9) }} />
      <rect x="96" y="88" width="28" height="5" rx="2" style={{ fill: P }} />
      <rect x="96" y="100" width="20" height="5" rx="2" style={{ fill: tint(72) }} />
      <rect x="134" y="76" width="48" height="42" rx="9" fill={`url(#${u}cts4)`} strokeWidth="2" strokeLinejoin="round" style={{ stroke: tint(9) }} />
      <rect x="144" y="88" width="28" height="5" rx="2" style={{ fill: P }} />
      <rect x="144" y="100" width="20" height="5" rx="2" style={{ fill: tint(72) }} />
      <path transform="translate(166 98)" d="M0 0L0 34L9 26L15 40L23 36L17 23L29 23Z" strokeWidth="3" strokeLinejoin="round" style={{ fill: P, stroke: "#fff" }} />
    </svg>
  );
};

export const CmsArt: Illustration = ({ className }) => {
  const u = useId().replace(/:/g, "");
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="10 -14 200 184" className={className} aria-hidden="true" focusable="false">
      <defs>
      <linearGradient id={`${u}pts5`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="1" style={{ stopColor: "#fff" }} />
      <stop offset="1" stopOpacity="1" style={{ stopColor: tint(14) }} />
      </linearGradient>
      <linearGradient id={`${u}pss5`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="0.75" style={{ stopColor: tint(58) }} />
      <stop offset="1" stopOpacity="0.9" style={{ stopColor: tint(73) }} />
      </linearGradient>
      <linearGradient id={`${u}cts5`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="1" style={{ stopColor: tint(19) }} />
      <stop offset="1" stopOpacity="1" style={{ stopColor: tint(54) }} />
      </linearGradient>
      <linearGradient id={`${u}cls5`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="0.95" style={{ stopColor: tint(61) }} />
      <stop offset="1" stopOpacity="0.95" style={{ stopColor: P }} />
      </linearGradient>
      <linearGradient id={`${u}crs5`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="0.95" style={{ stopColor: tint(46) }} />
      <stop offset="1" stopOpacity="0.95" style={{ stopColor: tint(87) }} />
      </linearGradient>
      <filter id={`${u}bs5`} x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="7" />
      </filter>
      </defs>
      <path transform="translate(0 14)" d="M100 79Q110 74 120 79L174 106Q184 112 174 118L120 145Q110 150 100 145L46 118Q36 112 46 106Z" opacity=".35" filter={`url(#${u}bs5)`} style={{ fill: tint(42) }} />
      <path transform="translate(0 10)" d="M100 79Q110 74 120 79L174 106Q184 112 174 118L120 145Q110 150 100 145L46 118Q36 112 46 106Z" fill={`url(#${u}pss5)`} />
      <path transform="translate(0 0)" d="M100 79Q110 74 120 79L174 106Q184 112 174 118L120 145Q110 150 100 145L46 118Q36 112 46 106Z" fill={`url(#${u}pts5)`} style={{ stroke: tint(22) }} />
      <rect x="48" y="24" width="100" height="100" rx="12" fill={`url(#${u}crs5)`} strokeWidth="2" strokeLinejoin="round" style={{ stroke: tint(9) }} />
      <rect x="58" y="36" width="80" height="26" rx="6" style={{ fill: tint(3) }} />
      <rect x="58" y="70" width="36" height="42" rx="6" style={{ fill: tint(19) }} />
      <rect x="102" y="72" width="34" height="6" rx="3" style={{ fill: "#fff" }} />
      <rect x="102" y="86" width="34" height="6" rx="3" style={{ fill: "#fff" }} />
      <rect x="102" y="100" width="24" height="6" rx="3" style={{ fill: "#fff" }} />
      <rect x="66" y="46" width="48" height="6" rx="3" style={{ fill: P }} />
      <circle cx="154" cy="34" r="27" strokeWidth="5" style={{ fill: P, stroke: "#fff" }} />
      <path d="M154 48V22M143 32l11-11 11 11" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "#fff" }} />
    </svg>
  );
};

export const MaintenanceArt: Illustration = ({ className }) => {
  const u = useId().replace(/:/g, "");
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="10 -14 200 184" className={className} aria-hidden="true" focusable="false">
      <defs>
      <linearGradient id={`${u}pts6`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="1" style={{ stopColor: "#fff" }} />
      <stop offset="1" stopOpacity="1" style={{ stopColor: tint(14) }} />
      </linearGradient>
      <linearGradient id={`${u}pss6`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="0.75" style={{ stopColor: tint(58) }} />
      <stop offset="1" stopOpacity="0.9" style={{ stopColor: tint(73) }} />
      </linearGradient>
      <linearGradient id={`${u}cts6`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="1" style={{ stopColor: tint(19) }} />
      <stop offset="1" stopOpacity="1" style={{ stopColor: tint(54) }} />
      </linearGradient>
      <linearGradient id={`${u}cls6`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="0.95" style={{ stopColor: tint(61) }} />
      <stop offset="1" stopOpacity="0.95" style={{ stopColor: P }} />
      </linearGradient>
      <linearGradient id={`${u}crs6`} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopOpacity="0.95" style={{ stopColor: tint(46) }} />
      <stop offset="1" stopOpacity="0.95" style={{ stopColor: tint(87) }} />
      </linearGradient>
      <filter id={`${u}bs6`} x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="7" />
      </filter>
      </defs>
      <path transform="translate(0 14)" d="M100 79Q110 74 120 79L174 106Q184 112 174 118L120 145Q110 150 100 145L46 118Q36 112 46 106Z" opacity=".35" filter={`url(#${u}bs6)`} style={{ fill: tint(42) }} />
      <path transform="translate(0 10)" d="M100 79Q110 74 120 79L174 106Q184 112 174 118L120 145Q110 150 100 145L46 118Q36 112 46 106Z" fill={`url(#${u}pss6)`} />
      <path transform="translate(0 0)" d="M100 79Q110 74 120 79L174 106Q184 112 174 118L120 145Q110 150 100 145L46 118Q36 112 46 106Z" fill={`url(#${u}pts6)`} style={{ stroke: tint(22) }} />
      <path d="M58 78V62a52 52 0 01104 0V78" strokeWidth="11" fill="none" strokeLinecap="round" style={{ stroke: P }} />
      <rect x="46" y="66" width="30" height="48" rx="13" fill={`url(#${u}cls6)`} strokeWidth="2" strokeLinejoin="round" style={{ stroke: tint(9) }} />
      <rect x="144" y="66" width="30" height="48" rx="13" fill={`url(#${u}cls6)`} strokeWidth="2" strokeLinejoin="round" style={{ stroke: tint(9) }} />
      <path d="M122 46a19 19 0 00-25 23L80 90a8 8 0 0011 11l19-19a19 19 0 0024-24l-12 12-12-3-2-11Z" fill={`url(#${u}crs6)`} strokeWidth="3" strokeLinejoin="round" style={{ stroke: P }} />
      <path d="M159 114q-5 15-33 14" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" style={{ stroke: P }} />
      <circle cx="122" cy="128" r="8" style={{ fill: P }} />
    </svg>
  );
};
