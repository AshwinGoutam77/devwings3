"use client";
import React, { useEffect, useMemo, useRef, useState } from 'react'
import Header from '../Header'
import Container from '../Container'
import { motion } from 'framer-motion'
import { ActionButton } from '../ui/Button'

/* ------------------------------------------------------------------ */
/*  Carousel items                                                    */
/* ------------------------------------------------------------------ */
type Slide = { src: string; name: string; alt?: string; video?: string }

const SLIDES: Slide[] = [
    { src: '/portfolio/showcase/popipro.webp', name: 'Popipro', alt: 'Popipro website: smart NFC business cards and digital profiles' },
    { src: '/portfolio/showcase/kpi-digital.webp', name: 'KPI Digital', alt: 'KPI Digital website on three phones' },
    { src: '/portfolio/showcase/rightfirms.webp', name: 'RightFirms', alt: 'RightFirms directory website' },
    { src: '/portfolio/showcase/pip-pip-yalah.webp', name: 'Pip Pip Yalah', alt: 'Pip Pip Yalah carpooling website on three phones' },
    { src: '/portfolio/showcase/big-bang.webp', name: 'Big Bang', alt: 'Big Bang consulting website pages' },
    { src: '/portfolio/showcase/world-caregivers.webp', name: 'World Caregivers', alt: 'World Caregivers website on three phones' },
]

/* ------------------------------------------------------------------ */
/*  Curved carousel - tuning knobs                                    */
/* ------------------------------------------------------------------ */
const BASE_CARD_W = 510
const BASE_CARD_H = 417
const BASE_SLOT = 470
const BASE_CURVE = 120
const BASE_HEIGHT = 450
const SPEED = 60

const CENTER_SCALE = 0.58
const EDGE_GROWTH = 0.5
const SPREAD = 0.68
const TURN = 42
const PERSPECTIVE = 1000
const MAX_U = 1.3

// Minimum number of cards rendered (rounded up to a multiple of slides.length
// so the loop wraps seamlessly).
const MIN_ITEMS = 18

const getScale = (width: number) => Math.min(1, Math.max(0.45, width / 1500))

/** Same height math the render loop uses, so we can reserve space before the carousel starts. */
const getWrapHeight = (W: number) => {
    const k = getScale(W)
    const mobile = window.innerWidth < 1020
    if (mobile) {
        const cardW = Math.min(W * 0.44, 260)
        const cardH = cardW * (450 / 550)
        return Math.round(cardH + 40)
    }
    return Math.round(BASE_HEIGHT * k)
}

/** Preload + decode a single image. Never rejects, so a broken image can't block the carousel. */
const preloadImage = (src: string) =>
    new Promise<void>((resolve) => {
        const img = new Image()
        img.decoding = 'async'
        img.onload = () => {
            if (typeof img.decode === 'function') {
                img.decode().then(() => resolve()).catch(() => resolve())
            } else {
                resolve()
            }
        }
        img.onerror = () => resolve()
        img.src = src
    })

const CurvedCarousel: React.FC<{ slides: Slide[] }> = ({ slides }) => {
    const wrapRef = useRef<HTMLDivElement>(null)
    const cardRefs = useRef<(HTMLDivElement | null)[]>([])
    const [isMobile, setIsMobile] = useState(false)
    const [ready, setReady] = useState(false)

    // Check screen size to toggle mobile vs desktop behavior (< 1020px)
    useEffect(() => {
        const checkWidth = () => {
            setIsMobile(window.innerWidth < 1020)
        }
        checkWidth()
        window.addEventListener('resize', checkWidth)
        return () => window.removeEventListener('resize', checkWidth)
    }, [])

    // Preload only the unique images (6, not 30), then mark the carousel ready.
    // Video slides are not awaited; their poster image is.
    useEffect(() => {
        let cancelled = false
        const unique = Array.from(new Set(slides.map((s) => s.src)))

        Promise.all(unique.map(preloadImage)).then(() => {
            if (!cancelled) setReady(true)
        })

        return () => {
            cancelled = true
        }
    }, [slides])

    // Reserve the carousel's final height right away (before it is ready)
    // so the page layout doesn't jump when it fades in.
    useEffect(() => {
        const wrap = wrapRef.current
        if (!wrap) return
        const setHeight = () => {
            wrap.style.height = `${getWrapHeight(wrap.clientWidth)}px`
        }
        setHeight()
        window.addEventListener('resize', setHeight)
        return () => window.removeEventListener('resize', setHeight)
    }, [])

    const items = useMemo(() => {
        const out: Slide[] = []
        if (!slides.length) return out
        const target = Math.ceil(MIN_ITEMS / slides.length) * slides.length
        while (out.length < target) out.push(...slides)
        return out
    }, [slides])

    useEffect(() => {
        if (!ready) return // only start the animation once images are loaded
        const wrap = wrapRef.current
        if (!wrap) return

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        let offset = 0
        let dragging = false
        let paused = false
        let lastX = 0
        let lastHeight = 0
        let last = performance.now()
        let raf = 0

        const render = () => {
            const W = wrap.clientWidth
            const halfW = W / 2
            const k = getScale(W)
            const mobile = window.innerWidth < 1020

            // Adjust card sizing and slot width for mobile to comfortably fit ~2 cards
            const cardW = mobile ? Math.min(W * 0.44, 260) : BASE_CARD_W * k
            const cardH = mobile ? cardW * (450 / 550) : BASE_CARD_H * k
            const slot = mobile ? cardW + 16 : BASE_SLOT * k
            const curve = mobile ? 0 : BASE_CURVE * k // No curve on mobile!
            const L = items.length * slot

            const h = Math.round(mobile ? cardH + 40 : BASE_HEIGHT * k)
            if (h !== lastHeight) {
                wrap.style.height = `${h}px`
                lastHeight = h
            }

            items.forEach((_, i) => {
                const el = cardRefs.current[i]
                if (!el) return

                let p = (((i * slot + offset) % L) + L) % L
                p -= L / 2
                const u = p / halfW

                if (Math.abs(u) > MAX_U) {
                    el.style.visibility = 'hidden'
                    return
                }
                el.style.visibility = 'visible'

                // On mobile, keep it a flat track layout without bowl curving or 3D rotation turns
                const x = mobile ? p : halfW * (SPREAD * u + (1 - SPREAD) * u * u * u)
                const y = mobile ? 0 : -curve * u * u
                const scale = mobile ? 1 : CENTER_SCALE + EDGE_GROWTH * u * u
                const turn = mobile ? 0 : -Math.max(-1.25, Math.min(1.25, u)) * TURN
                const roll = mobile ? 0 : -u * 3

                el.style.width = `${cardW}px`
                el.style.height = `${cardH}px`
                el.style.zIndex = String(Math.round(100 - Math.abs(u) * 50))
                el.style.transform = `translate3d(${x}px, ${y + (mobile ? 0 : curve)}px, 0) translateX(-50%) rotateY(${turn}deg) rotate(${roll}deg) scale(${scale})`
            })
        }

        const tick = (now: number) => {
            const dt = Math.min(0.05, (now - last) / 1000)
            last = now
            if (!dragging && !paused && !reduceMotion) {
                offset -= SPEED * getScale(wrap.clientWidth) * dt
            }
            render()
            raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)

        const onDown = (e: PointerEvent) => {
            dragging = true
            lastX = e.clientX
            wrap.setPointerCapture(e.pointerId)
            wrap.style.cursor = 'grabbing'
        }
        const onMove = (e: PointerEvent) => {
            if (!dragging) return
            offset += (e.clientX - lastX) / SPREAD
            lastX = e.clientX
        }
        const onUp = (e: PointerEvent) => {
            dragging = false
            wrap.style.cursor = 'grab'
            if (wrap.hasPointerCapture(e.pointerId)) wrap.releasePointerCapture(e.pointerId)
        }
        const onEnter = () => (paused = true)
        const onLeave = () => (paused = false)

        wrap.addEventListener('pointerdown', onDown)
        wrap.addEventListener('pointermove', onMove)
        wrap.addEventListener('pointerup', onUp)
        wrap.addEventListener('pointercancel', onUp)
        wrap.addEventListener('mouseenter', onEnter)
        wrap.addEventListener('mouseleave', onLeave)

        return () => {
            cancelAnimationFrame(raf)
            wrap.removeEventListener('pointerdown', onDown)
            wrap.removeEventListener('pointermove', onMove)
            wrap.removeEventListener('pointerup', onUp)
            wrap.removeEventListener('pointercancel', onUp)
            wrap.removeEventListener('mouseenter', onEnter)
            wrap.removeEventListener('mouseleave', onLeave)
        }
    }, [items, ready])

    return (
        <div
            ref={wrapRef}
            className="relative w-full select-none cursor-grab overflow-hidden transition-opacity duration-700"
            style={{
                touchAction: 'pan-y',
                perspective: `${isMobile ? 0 : PERSPECTIVE}px`,
                opacity: ready ? 1 : 0,
            }}
        >
            {items.map((slide, i) => (
                <div
                    key={i}
                    ref={(el) => {
                        cardRefs.current[i] = el
                    }}
                    className="absolute top-0 left-1/2 overflow-hidden rounded-[20px] sm:rounded-[28px] bg-neutral-900 will-change-transform cursorglow shadow-lg"
                    style={{ transformOrigin: '50% 0%', visibility: 'hidden' }}
                >
                    {slide.video ? (
                        <video
                            src={slide.video}
                            poster={slide.src}
                            autoPlay
                            muted
                            loop
                            playsInline
                            draggable={false}
                            className="h-full w-full object-cover pointer-events-none"
                        />
                    ) : (
                        <img
                            src={slide.src}
                            alt={slide.alt ?? ''}
                            draggable={false}
                            decoding="async"
                            className="h-full w-full object-cover pointer-events-none"
                        />
                    )}
                    <span className="pointer-events-none absolute bottom-3 left-3 rounded-lg bg-ink/90 px-3 py-1.5 font-display text-xs font-bold text-white sm:bottom-4 sm:left-4 sm:text-base">
                        {slide.name}
                    </span>
                </div>
            ))}
        </div>
    )
}

/* ------------------------------------------------------------------ */
/*  Hero heading: direct port of devwings.com's own live ".hr" hero    */
/*  mechanism (clip-path reveal + sliding cursor bar + fading cap/base */
/*  guide lines), scoped under .hw-hero-type so its class names        */
/*  (.out/.fill/.cur/.g) can never collide with other styles on the    */
/*  site. Self-contained here only - the shared Heading component is   */
/*  untouched and still used everywhere else.                          */
/* ------------------------------------------------------------------ */
/* Words of the earlier first screen. The live homepage is app/components/site/Home.tsx. */
const home = {
    h1: 'Engineering-led technology partner for software, websites, SEO and AI',
    intro: 'Devwings helps businesses plan, build, improve and evolve digital products, software platforms and digital experiences. We ask before we build, and we stay after we deliver.',
    eyebrow: 'We listen. We build. We stay.',
    cta: 'Discuss a Project',
    second: { label: 'See Our Work', href: '/work' },
}
const [, HERO_LINE_1, HERO_LINE_2] = home.h1.match(/^(.*?) (for .*)$/)!
const HERO_SUBHEADING = home.intro

const HeroHeading: React.FC = () => {
    const rootRef = useRef<HTMLDivElement>(null)
    const [stage, setStage] = useState<'idle' | 'in' | 'built'>('idle')

    useEffect(() => {
        const el = rootRef.current
        if (!el) return
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const timers: number[] = []
        const io = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return
                setStage('in')
                timers.push(window.setTimeout(() => setStage('built'), reduce ? 0 : 2700))
                io.disconnect()
            },
            { threshold: 0.1 }
        )
        io.observe(el)

        return () => {
            io.disconnect()
            timers.forEach(clearTimeout)
        }
    }, [])

    const stageClass = stage === 'idle' ? '' : stage === 'in' ? 'is-in' : 'is-in is-built'

    return (
        <div ref={rootRef} className={`hw-hero-type w-full max-w-full ${stageClass}`}>
            <h1 className="hw-h1" aria-label={`${HERO_LINE_1} ${HERO_LINE_2}`}>
                <span className="hr-ln l1" aria-hidden="true">
                    <span className="out">{HERO_LINE_1}</span>
                    <span className="fill">{HERO_LINE_1}</span>

                </span>
                <br />
                <span className="hr-ln l2" aria-hidden="true">
                    <span className="out">{HERO_LINE_2}</span>
                    <span className="fill">{HERO_LINE_2}</span>

                </span>
            </h1>

            <p className="hw-sub">{HERO_SUBHEADING}</p>

            <style>{`
                .hw-hero-type {
                    --hw-ink: var(--color-title);
                    --hw-muted: var(--color-body);
                    --hw-leaf: #2F7A1F;
                    --hw-lime: #C8F03C;
                    position: relative;
                    width: 100%;
                    max-width: 100%;
                    text-align: center;
                    isolation: isolate;
                }
                    .eyebrow-home {
    margin-bottom: var(--gap-home-intro);
    font-family: var(--font-display);
    letter-spacing: .06em;
    text-transform: uppercase;
    align-items: center;
    justify-content: center;
    white-space: nowrap;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.2;
    display: inline-flex;
    gap: 10px;
    color: var(--color-primary);
}

@media (max-width: 480px) {
    .eyebrow-home .dot{
    width:4px;
    height:4px;
    }

    .eyebrow-home {
        font-size: 12px;
        gap: 5px;
    }
}

@media (max-width: 360px) {
    .eyebrow-home {
        font-size: 11px;
        gap: 4px;
    }
}
                /* center glow, matching the live site's radial-gradient behind the heading */
                .hw-hero-type::before {
                        content: "";
                        position: absolute;
                        top: 58%;
                        left: 50%;
                        width: min(935px, 140%);
                        height: 460px;
                        transform: translate(-50%, -55%);
                        background: radial-gradient(ellipse at center, rgb(200 240 60 / 22%), transparent 70%);
                        pointer-events: none;
                        z-index: -1;
                }

                .hw-hero-type .hw-h1 {
                    margin: 0;
                    font-size: clamp(30px, 4.9vw, 72px);
                    line-height: 1.06;
                    letter-spacing: -.04em;
                    font-weight: 700;
                    color: var(--hw-ink);
                    max-width: 100%;
                    overflow-wrap: break-word;
                }

                .hw-hero-type .hr-ln { position: relative; display: inline-block; max-width: 100%; white-space: nowrap; }
                .hw-hero-type .hr-ln + br + .hr-ln { margin-top: 2px; }

                @media (max-width: 820px) {
                    .hw-hero-type .hw-h1 { font-size: clamp(25px, 5.6vw, 39px); line-height: 1.12; }
                    .hw-hero-type .hr-ln { white-space: normal; }
                }

                /* hollow outline layer: the full line, always present as a ghost preview */
                .hw-hero-type .hr-ln .out {
                    color: transparent;
                    -webkit-text-stroke: 1.2px var(--color-primary);
                }
                /* solid fill layer: clipped away, then revealed left-to-right */
                .hw-hero-type .hr-ln .fill {
                    position: absolute;
                    inset: 0;
                    color: var(--hw-ink);
                    clip-path: inset(-10% 100% -20% 0);
                }
                .hw-hero-type.is-in .hr-ln .fill { animation: hwHeroBuild 1.25s cubic-bezier(.65,0,.35,1) forwards; }
                .hw-hero-type.is-in .hr-ln.l1 .fill { animation-delay: .5s; }
                .hw-hero-type.is-in .hr-ln.l2 .fill { animation-delay: 1.35s; }

                @keyframes hwHeroBuild { to { clip-path: inset(-10% -2% -20% 0); } }

                .hw-hero-type.is-built .hr-ln .out {
                    -webkit-text-stroke-color: transparent;
                    transition: -webkit-text-stroke-color .6s;
                }

                .hw-hero-type .hw-sub { 
                    width: 100%;
                    max-width: 62ch;
                    font-size: clamp(14px, 3.8vw, 18px);
                    line-height: 1.6;
                    color: var(--hw-muted); 
                    margin-left: auto;
                    margin-right: auto;
                    margin-top: var(--gap-home-intro);
                }

                @media (prefers-reduced-motion: reduce) {
                    .hw-hero-type * { animation: none !important; transition: none !important; }
                    .hw-hero-type .hr-ln .fill { clip-path: none; }
                }
            `}</style>
        </div>
    )
}

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

const Homehero = () => {
    return (
        <section
            className="relative overflow-hidden xl:min-h-[100svh] flex flex-col items-center justify-start w-full home-page-hro-section"
            style={{ backgroundColor: 'var(--color-hero)' }}
        >
            <div className="w-full absolute top-0 z-20">
                <Header whiteBgHeader />
            </div>

            <div className="relative z-10 mt-5 w-full flex-1 flex flex-col justify-center pt-16 sm:pt-28">
                <Container classes="place-items-center flex flex-col sm:items-center sm:justify-center sm:text-center pt-6 sm:pt-10">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex justify-center"
                    >
                        <div className='flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 sm:gap-5! eyebrow-home'>
                            {home.eyebrow.split('. ').map((t, i) => (
                                <React.Fragment key={t}>
                                    {i > 0 && <span aria-hidden="true" className='w-2 h-2 rounded-full bg-primary dot'></span>}
                                    <span>{t.replace('.', '')}.</span>
                                </React.Fragment>
                            ))}
                        </div>

                    </motion.div>

                    <div className="w-full flex justify-center">
                        <HeroHeading />
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="flex flex-wrap justify-center gap-3 w-full sm:w-auto mt-[44px]"
                    >
                        <ActionButton variant='primary' slug='/contact'>
                            {home.cta}
                        </ActionButton>
                        <ActionButton variant='secondary' slug={home.second.href}>
                            {home.second.label}
                        </ActionButton>
                    </motion.div>
                </Container>
            </div>

            <div className="relative z-10 w-full shrink-0 pb-6 lg:mt-0 mt-10">
                <CurvedCarousel slides={SLIDES} />
            </div>
        </section>
    )
}

export default Homehero