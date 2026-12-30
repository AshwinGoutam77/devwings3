"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Variant = "none" | "glow" | "heading";

export interface CustomCursorProps {
    /** circle over elements with the glow class – bigger, with arrow (px) */
    glowSize?: number;
    /** circle over elements with the heading class – biggest, no arrow (px) */
    headingSize?: number;
    /** class selector(s) that trigger the "big, no arrow" cursor */
    headingSelector?: string;
    /** class selector(s) that trigger the "big + arrow" cursor */
    glowSelector?: string;
    /** hide the system cursor */
    hideNativeCursor?: boolean;
}

/**
 * Mount once in your root layout:  <CustomCursor />
 *
 * Cursor states
 *  - default (incl. links / buttons)  nothing shown
 *  - class="heading"                  circle, NO arrow
 *  - class="cursorglow"               bigger circle + arrow
 *    (also accepted: "cursor-heading" and "cursor-glow")
 *
 * The cursor is white with `mix-blend-difference`, so it inverts what is behind
 * it – content and images stay visible instead of being covered.
 * The closest matching ancestor wins if heading / glow elements are nested.
 */
export default function CustomCursor({
    glowSize = 90,
    headingSize = 50,
    // every page title counts, not only ones rendered through <Heading>
    headingSelector = "h1, h2, .heading, .cursor-heading",
    glowSelector = ".cursorglow, .cursor-glow",
    hideNativeCursor = false,
}: CustomCursorProps) {
    const [enabled, setEnabled] = useState(false);
    const [visible, setVisible] = useState(false);
    const [variant, setVariant] = useState<Variant>("none");
    const [pressed, setPressed] = useState(false);

    // raw pointer position + a soft spring so the circle glides behind it
    const x = useMotionValue(-100);
    const y = useMotionValue(-100);
    const sx = useSpring(x, { stiffness: 140, damping: 22, mass: 0.5 });
    const sy = useSpring(y, { stiffness: 140, damping: 22, mass: 0.5 });

    // only on devices with a real mouse
    useEffect(() => {
        const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
        const update = () => setEnabled(mq.matches);
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, []);

    useEffect(() => {
        if (!enabled) return;

        const allSelector = `${headingSelector}, ${glowSelector}`;
        let shown = false;

        const onMove = (e: PointerEvent) => {
            x.set(e.clientX);
            y.set(e.clientY);
            if (!shown) {
                sx.jump(e.clientX); // first move: start under the pointer
                sy.jump(e.clientY);
                shown = true;
                setVisible(true);
            }
        };

        const onOver = (e: PointerEvent) => {
            const target = e.target as Element | null;
            const el = target?.closest?.(allSelector);
            if (!el) return setVariant("none");
            if (el.matches(headingSelector)) return setVariant("heading");
            if (el.matches(glowSelector)) return setVariant("glow");
            setVariant("none");
        };

        const onDown = () => setPressed(true);
        const onUp = () => setPressed(false);
        const onLeave = () => {
            shown = false;
            setVisible(false);
            setVariant("none");
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("pointerover", onOver, { passive: true });
        window.addEventListener("pointerdown", onDown);
        window.addEventListener("pointerup", onUp);
        document.documentElement.addEventListener("mouseleave", onLeave);
        return () => {
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerover", onOver);
            window.removeEventListener("pointerdown", onDown);
            window.removeEventListener("pointerup", onUp);
            document.documentElement.removeEventListener("mouseleave", onLeave);
        };
    }, [enabled, headingSelector, glowSelector, x, y, sx, sy]);

    if (!enabled) return null;

    const sizes: Record<Variant, number> = {
        none: 0,
        glow: glowSize,
        heading: headingSize,
    };
    const size = sizes[variant] * (pressed ? 0.9 : 1);
    const showArrow = variant === "glow";
    const arrowSize = Math.round(sizes[variant] * 0.36);

    return (
        <>
            {hideNativeCursor && <style>{`html, html * { cursor: none !important; }`}</style>}

            <motion.div
                aria-hidden
                className="pointer-events-none fixed left-0 top-0 z-[9999] mix-blend-difference"
                style={{ x: sx, y: sy }}
                animate={{ opacity: visible && variant !== "none" ? 1 : 0 }}
                transition={{ duration: 0.2 }}
            >
                {/* circle centred on the pointer; its width / height are animated */}
                <motion.div
                    className="absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white"
                    animate={{ width: size, height: size }}
                    transition={{ type: "spring", stiffness: 240, damping: 24, mass: 0.6 }}
                >
                    {/* black inside a difference-blended white shape = a see-through arrow */}
                    <motion.span
                        className="flex text-black"
                        animate={{
                            opacity: showArrow ? 1 : 0,
                            scale: showArrow ? 1 : 0.4,
                            rotate: showArrow ? 0 : -45,
                        }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <ArrowUpRight size={arrowSize} strokeWidth={1.75} />
                    </motion.span>
                </motion.div>
            </motion.div>
        </>
    );
}