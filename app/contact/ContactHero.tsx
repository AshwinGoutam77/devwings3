"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Header from "../components/Header";
import Container from "../components/Container";
import Breadcrumbs from "../components/Breadcrumbs";
import Eyebrow from "../components/Eyebrow";
import HeroBackground from "../components/HeroBackground";
import { ActionButton } from "../components/ui/Button";
import page from "@/content/final/contact.json";

/* ======================= Animated globe ======================= */

type Vec3 = [number, number, number];
type Projected = [number, number, number, number]; // x, y, depth, distance² from centre

interface HeroGlobeProps {
    className?: string;
    /** [longitude, latitude] of the studio */
    home?: [number, number];
    homeLabel?: string;
    /** [longitude, latitude] of client locations the arcs fly to */
    destinations?: [number, number][];
    /** Country the globe turns to; null lets it spin freely */
    focus?: Country | null;
    colors?: {
        ocean?: [string, string];
        land?: string; // rgb triplet "12,50,32"
        arc?: string; // rgb triplet "47,122,31"
        accent?: string;
        ink?: string;
    };
}

/* Rough continent outlines ([lon, lat]) used to place the land dots */
const LAND: [number, number][][] = [
    [[-168,65],[-140,70],[-95,72],[-80,63],[-60,55],[-55,48],[-70,43],[-76,35],[-81,25],[-97,26],[-97,18],[-87,15],[-80,8],[-92,15],[-105,20],[-117,32],[-124,40],[-124,48],[-135,58],[-150,60],[-165,55]],
    [[-55,60],[-45,60],[-20,70],[-20,82],[-60,82],[-70,76]],
    [[-80,8],[-60,10],[-50,0],[-35,-7],[-40,-22],[-48,-28],[-58,-38],[-65,-55],[-73,-50],[-72,-30],[-71,-18],[-81,-5]],
    [[-10,36],[-9,43],[-2,44],[-5,48],[2,51],[8,54],[10,58],[5,62],[15,69],[28,71],[40,67],[45,55],[40,45],[28,41],[23,37],[15,38],[12,44],[3,42]],
    [[-5,50],[2,51],[0,54],[-3,58],[-6,56]],
    [[-17,21],[-10,30],[-5,36],[10,37],[32,31],[35,28],[43,12],[51,12],[40,-2],[40,-15],[33,-25],[20,-35],[17,-29],[12,-17],[13,-5],[9,4],[-8,4],[-17,14]],
    [[44,-25],[50,-15],[49,-12],[44,-16]],
    [[28,41],[40,45],[45,55],[40,67],[60,70],[80,73],[105,78],[140,72],[180,68],[170,60],[160,58],[140,50],[135,43],[127,38],[122,30],[120,22],[108,20],[108,12],[104,1],[98,8],[98,16],[92,22],[88,22],[80,15],[77,8],[73,20],[67,25],[57,25],[52,30],[48,30],[43,12],[35,28],[35,36]],
    [[95,5],[105,-6],[120,-9],[135,-5],[140,-8],[130,-2],[118,5],[108,2]],
    [[130,31],[141,36],[142,45],[139,40]],
    [[114,-22],[122,-18],[130,-12],[137,-12],[142,-11],[146,-19],[153,-26],[150,-37],[140,-38],[132,-32],[115,-34]],
    [[172,-34],[178,-38],[174,-41],[167,-46],[172,-42]],
];

interface Country {
    /** File name in /public/flags */
    code: string;
    name: string;
    /** [longitude, latitude] of the point on the globe */
    at: [number, number];
}

/* Countries served, confirmed by the owner on 2026-12-26. India is the home pin. */
const COUNTRIES: Country[] = [
    { code: "in", name: "India", at: [75.8, 26.9] },
    { code: "us", name: "United States", at: [-98, 39] },
    { code: "gb", name: "United Kingdom", at: [-0.1, 51.5] },
    { code: "ca", name: "Canada", at: [-79.4, 43.7] },
    { code: "au", name: "Australia", at: [151.2, -33.9] },
    { code: "ae", name: "UAE", at: [55.3, 25.2] },
    { code: "de", name: "Germany", at: [13.4, 52.5] },
    { code: "sg", name: "Singapore", at: [103.8, 1.35] },
    { code: "nl", name: "Netherlands", at: [4.9, 52.4] },
    { code: "sa", name: "Saudi Arabia", at: [46.7, 24.7] },
    { code: "ch", name: "Switzerland", at: [8.5, 47.4] },
];
const DEFAULT_DESTS = COUNTRIES.slice(1).map((c) => c.at);

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;
const vec = (lon: number, lat: number): Vec3 => [
    Math.cos(lat * D2R) * Math.sin(lon * D2R),
    Math.sin(lat * D2R),
    Math.cos(lat * D2R) * Math.cos(lon * D2R),
];

const inPoly = (x: number, y: number, p: [number, number][]) => {
    let c = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
        const [xi, yi] = p[i], [xj, yj] = p[j];
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
};

/* Land dots are the same for every globe, so build them once per page */
let LAND_DOTS: Vec3[] | null = null;
const getLandDots = () => {
    if (LAND_DOTS) return LAND_DOTS;
    const dots: Vec3[] = [];
    const N = 16000, ga = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
        const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = ga * i;
        const x = Math.cos(th) * r, z = Math.sin(th) * r;
        if (LAND.some((p) => inPoly(Math.atan2(x, z) * R2D, Math.asin(y) * R2D, p))) dots.push([x, y, z]);
    }
    return (LAND_DOTS = dots);
};

/* Great-circle point that lifts off the surface mid-flight */
const slerp = (a: Vec3, b: Vec3, t: number): Vec3 => {
    const d = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
    const w = Math.acos(d), s = Math.sin(w);
    const k1 = Math.sin((1 - t) * w) / s, k2 = Math.sin(t * w) / s;
    const h = 1 + 0.26 * (w / Math.PI) * Math.sin(Math.PI * t);
    return [(a[0] * k1 + b[0] * k2) * h, (a[1] * k1 + b[1] * k2) * h, (a[2] * k1 + b[2] * k2) * h];
};

function HeroGlobe({
    className = "",
    home = [75.8, 26.9],
    homeLabel = "India",
    destinations = DEFAULT_DESTS,
    focus = null,
    colors = {},
}: HeroGlobeProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const focusRef = useRef<Country | null>(null);
    const snapRef = useRef<(() => void) | null>(null);

    useEffect(() => {
        focusRef.current = focus;
        snapRef.current?.();
    }, [focus]);

    const ocean = colors.ocean ?? ["#FFFFFF", "#E6EEDF"];
    const land = colors.land ?? "12,50,32";
    const arc = colors.arc ?? "47,122,31";
    const accent = colors.accent ?? "#C8F03C";
    const ink = colors.ink ?? "#0C3220";

    useEffect(() => {
        const cv = canvasRef.current;
        if (!cv) return;
        const ctx = cv.getContext("2d");
        if (!ctx) return;

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const dots = getLandDots();
        const HOME = vec(home[0], home[1]);
        const DESTS = destinations.map(([lo, la], i) => {
            const v = vec(lo, la);
            return {
                phase: i / destinations.length,
                speed: 0.0028 + (i % 4) * 0.0004,
                path: Array.from({ length: 56 }, (_, k) => slerp(HOME, v, k / 55)),
            };
        });

        let W = 0, H = 0, R = 0, cx = 0, cy = 0;
        let font = "system-ui";
        const size = () => {
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            const b = cv.getBoundingClientRect();
            W = b.width; H = b.height;
            cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            R = Math.min(W, H) * 0.42; // leaves room for the arcs, which rise above the globe
            cx = W / 2; cy = H / 2;
            font = getComputedStyle(cv).fontFamily || "system-ui";
        };

        let rotY = -home[0] * D2R + 0.25;
        const TAU = Math.PI * 2;
        let tilt = 0.4;
        let vel = 0.0016, velTilt = 0, dragging = false, lastX = 0, lastY = 0;

        // turn towards the chosen country, always the short way round; k = 1 jumps straight there
        const near = (from: number, to: number) => Math.atan2(Math.sin(to - from), Math.cos(to - from));
        const turnTo = (c: Country, k: number) => {
            rotY += near(rotY, -c.at[0] * D2R) * k;
            tilt += near(tilt, c.at[1] * D2R) * k;
        };
        let levelling = false; // easing back to the normal tilt after a country was shown

        const project = ([x, y, z]: Vec3): Projected => {
            const c = Math.cos(rotY), s = Math.sin(rotY);
            const X = x * c + z * s, Z = -x * s + z * c;
            const ct = Math.cos(tilt), st = Math.sin(tilt);
            const Y2 = y * ct - Z * st, Z2 = y * st + Z * ct;
            return [cx + X * R, cy - Y2 * R, Z2, X * X + Y2 * Y2];
        };
        const vis = (p: Projected) => p[2] > 0 || p[3] > 1;

        let t = 0;
        const draw = () => {
            if (!W || !H) return;
            ctx.clearRect(0, 0, W, H);

            // sphere
            const g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R);
            g.addColorStop(0, ocean[0]); g.addColorStop(1, ocean[1]);
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
            ctx.strokeStyle = "rgba(15,33,22,.12)"; ctx.lineWidth = 1; ctx.stroke();

            // land
            for (const d of dots) {
                const p = project(d); if (p[2] <= 0) continue;
                ctx.fillStyle = `rgba(${land},${(0.12 + p[2] * 0.55).toFixed(3)})`;
                const s = 0.9 + p[2] * 1.1; ctx.fillRect(p[0] - s / 2, p[1] - s / 2, s, s);
            }

            // flight arcs
            for (const d of DESTS) {
                const pts = d.path.map(project);
                ctx.lineWidth = 1.1; ctx.strokeStyle = `rgba(${arc},.28)`; ctx.beginPath();
                let pen = false;
                pts.forEach((p) => { if (vis(p)) { if (pen) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); pen = true; } else pen = false; });
                ctx.stroke();

                const prog = (t * d.speed + d.phase) % 1.25, head = Math.min(1, prog) * 55, tail = Math.max(0, head - 14);
                ctx.lineCap = "round"; ctx.lineWidth = 2.4;
                for (let i = Math.floor(tail); i < Math.floor(head); i++) {
                    const a = pts[i], b = pts[i + 1]; if (!vis(a) || !vis(b)) continue;
                    ctx.strokeStyle = `rgba(${arc},${((i - tail) / 14).toFixed(3)})`;
                    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
                }
                const hp = pts[Math.floor(head)];
                if (prog < 1 && vis(hp)) {
                    ctx.fillStyle = accent; ctx.strokeStyle = ink; ctx.lineWidth = 1.2;
                    ctx.beginPath(); ctx.arc(hp[0], hp[1], 3.6, 0, 7); ctx.fill(); ctx.stroke();
                }
                const end = pts[55];
                if (end[2] > 0) {
                    ctx.fillStyle = `rgb(${arc})`; ctx.beginPath(); ctx.arc(end[0], end[1], 2.6, 0, 7); ctx.fill();
                    if (prog >= 1) {
                        const k = (prog - 1) / 0.25;
                        ctx.strokeStyle = `rgba(${arc},${(1 - k).toFixed(3)})`; ctx.lineWidth = 1.4;
                        ctx.beginPath(); ctx.arc(end[0], end[1], 3 + k * 14, 0, 7); ctx.stroke();
                    }
                }
            }

            // home pin + label
            const shown = focusRef.current;
            const h = project(HOME);
            if (h[2] > 0) {
                const pulse = (t % 80) / 80;
                ctx.strokeStyle = `rgba(${arc},${(1 - pulse) * 0.7})`; ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.arc(h[0], h[1], 6 + pulse * 20, 0, 7); ctx.stroke();
                ctx.fillStyle = accent; ctx.strokeStyle = ink; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.arc(h[0], h[1], 6, 0, 7); ctx.fill(); ctx.stroke();
                if (homeLabel && !shown) {
                    ctx.font = `600 14px ${font}`;
                    const tw = ctx.measureText(homeLabel).width;
                    ctx.fillStyle = ink; ctx.beginPath();
                    if (ctx.roundRect) ctx.roundRect(h[0] + 12, h[1] - 12, tw + 18, 24, 12);
                    else ctx.rect(h[0] + 12, h[1] - 12, tw + 18, 24);
                    ctx.fill();
                    ctx.fillStyle = "#fff"; ctx.fillText(homeLabel, h[0] + 21, h[1] + 5);
                }
            }

            // chosen country: pin with its name above
            const f = shown && project(vec(shown.at[0], shown.at[1]));
            if (shown && f && f[2] > 0) {
                ctx.fillStyle = accent; ctx.strokeStyle = ink; ctx.lineWidth = 2;
                ctx.beginPath(); ctx.arc(f[0], f[1], 7, 0, 7); ctx.fill(); ctx.stroke();
                ctx.font = `600 14px ${font}`;
                const tw = ctx.measureText(shown.name).width;
                ctx.fillStyle = ink; ctx.beginPath();
                if (ctx.roundRect) ctx.roundRect(f[0] - tw / 2 - 11, f[1] - 42, tw + 22, 26, 13);
                else ctx.rect(f[0] - tw / 2 - 11, f[1] - 42, tw + 22, 26);
                ctx.fill();
                ctx.fillStyle = "#fff"; ctx.fillText(shown.name, f[0] - tw / 2, f[1] - 24);
            }
        };

        // animation loop, paused while off-screen
        let running = false, raf = 0;
        const loop = () => {
            if (!running) return;
            if (!dragging && focusRef.current) {
                turnTo(focusRef.current, 0.07);
                vel = 0.0016; velTilt = 0; levelling = true;
            } else if (!dragging) {
                // keep spinning, easing back to the idle speed
                rotY += vel; vel += (0.0016 - vel) * 0.02;
                // vertical momentum fades out; the globe stays at whatever angle it was left
                tilt += velTilt; velTilt *= 0.94;
                if (Math.abs(velTilt) < 0.00005) velTilt = 0;
                if (levelling) {
                    const d = near(tilt, 0.4);
                    tilt += d * 0.04;
                    levelling = Math.abs(d) > 0.01;
                }
                tilt = ((tilt % TAU) + TAU) % TAU;
            }
            t++; draw();
            raf = requestAnimationFrame(loop);
        };
        const io = new IntersectionObserver(([e]) => {
            const was = running;
            running = e.isIntersecting && !reduce;
            if (running && !was) raf = requestAnimationFrame(loop);
        }, { threshold: 0.1 });
        io.observe(cv);

        // reduced motion: no loop is running, so show the country at once
        snapRef.current = () => {
            if (!reduce) return;
            if (focusRef.current) turnTo(focusRef.current, 1);
            draw();
        };

        // resize
        const ro = new ResizeObserver(() => { size(); draw(); });
        ro.observe(cv);
        size(); draw();
        document.fonts?.ready.then(() => { font = getComputedStyle(cv).fontFamily || font; draw(); });

        // drag to spin
        const onDown = (e: PointerEvent) => { dragging = true; levelling = false; lastX = e.clientX; lastY = e.clientY; velTilt = 0; cv.setPointerCapture(e.pointerId); };
        const onMove = (e: PointerEvent) => {
            if (!dragging) return;
            const dx = e.clientX - lastX, dy = e.clientY - lastY;
            lastX = e.clientX; lastY = e.clientY;
            // when the globe is upside down, flip horizontal drag so it still follows the pointer
            const dir = Math.cos(tilt) < 0 ? -1 : 1;
            rotY += dx * 0.008 * dir; vel = dx * 0.0008 * dir;
            // vertical drag tilts the globe all the way round (360°)
            tilt += dy * 0.008; velTilt = dy * 0.0008;
            if (reduce) draw();
        };
        const onUp = () => { dragging = false; };
        cv.addEventListener("pointerdown", onDown);
        cv.addEventListener("pointermove", onMove);
        cv.addEventListener("pointerup", onUp);
        cv.addEventListener("pointercancel", onUp);

        return () => {
            snapRef.current = null;
            running = false;
            cancelAnimationFrame(raf);
            io.disconnect();
            ro.disconnect();
            cv.removeEventListener("pointerdown", onDown);
            cv.removeEventListener("pointermove", onMove);
            cv.removeEventListener("pointerup", onUp);
            cv.removeEventListener("pointercancel", onUp);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [home[0], home[1], homeLabel, destinations, ocean[0], ocean[1], land, arc, accent, ink]);

    return (
        <canvas
            ref={canvasRef}
            role="img"
            aria-label={`Globe with lines from ${homeLabel} to the other countries we work with`}
            style={{ width: "100%", height: "100%" }}
            className={`block h-full w-full cursor-grab touch-none select-none active:cursor-grabbing ${className}`}
        />
    );
}

/* ======================= Hero ======================= */
const STATS = [
    ["200+", "Digital solutions"],
    ["80+", "Client partnerships"],
    ["18+", "Years of engineering, led by our founder"],
    ["10+", "Countries served"],
];

interface HerosectionProps {
    label?: string;
    trail?: [name: string, href: string][];
    title: React.ReactNode | string;
    description?: string;
}

export default function ContactHero({
    title,
    description,
    label,
    trail,
}: HerosectionProps) {
    const [focus, setFocus] = useState<Country | null>(null);

    return (
        <div className="relative isolate overflow-hidden">
            <HeroBackground variant="center" />

            <div className="relative z-20">
                <Header whiteBgHeader />
                <Breadcrumbs trail={trail} />
            </div>

            <Container classes="relative z-10">
                <div className="grid items-center gap-6 pb-8 pt-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:pb-9 lg:pt-4">
                    <div>
                        {label && <Eyebrow text={label} />}
                        <h1 className="hero-title">{title}</h1>
                        {description && <p className="intro max-w-xl">{description}</p>}

                        <div className="mt-7 flex flex-wrap gap-3">
                            <ActionButton slug="#start">{page.cta}</ActionButton>
                            <ActionButton slug={page.second.href} variant="secondary">{page.second.label}</ActionButton>
                        </div>

                        <div className="mt-8 max-w-2xl border-t border-primary/20 pt-5">
                            <p id="countries-served" className="text-[15px] font-semibold text-ink">
                                Countries we work with
                                <span aria-hidden="true" className="ml-2 hidden font-normal text-muted lg:[@media(hover:hover)]:inline">Point at one to find it on the globe</span>
                            </p>
                            <ul aria-labelledby="countries-served" className="mt-3 flex flex-wrap gap-2 sm:max-w-[560px]">
                                {COUNTRIES.map((c) => (
                                    <li
                                        key={c.code}
                                        onPointerEnter={() => setFocus(c)}
                                        onPointerLeave={() => setFocus(null)}
                                        className={`flex items-center gap-2 rounded-full border bg-white py-1 pl-1 pr-3 text-sm font-medium text-ink transition-colors duration-200 ${focus === c ? "border-primary" : "border-transparent"}`}
                                    >
                                        <Image src={`/flags/${c.code}.svg`} alt="" width={26} height={26} unoptimized className="h-[26px] w-[26px] rounded-full object-cover ring-1 ring-ink/10" />
                                        {c.name}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className="relative hidden aspect-square w-full max-w-[520px] justify-self-center lg:block 2xl:max-w-[620px]">
                        <div aria-hidden="true" className="pointer-events-none absolute inset-[15%] rounded-full bg-lime-bg/25 blur-3xl" />
                        <HeroGlobe className="relative" focus={focus} />
                    </div>
                </div>

                <dl className="mb-10 grid grid-cols-2 gap-y-6 rounded-2xl bg-white/80 px-5 py-6 sm:px-8 lg:mb-14 lg:grid-cols-4 lg:divide-x lg:divide-primary/20">
                    {STATS.map(([v, l]) => (
                        <div key={l} className="flex flex-col-reverse justify-end pr-3 lg:px-7 lg:first:pl-0">
                            <dt className="mt-1 text-[15px] font-medium leading-snug text-ink">{l}</dt>
                            <dd className="font-display text-3xl font-bold tracking-tight text-primary">{v}</dd>
                        </div>
                    ))}
                </dl>
            </Container>
        </div>
    );
}
