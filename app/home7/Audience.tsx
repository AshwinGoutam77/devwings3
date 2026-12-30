"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import Container from "../components/Container";
import { AUDIENCES } from "./content";
import s from "./home7.module.css";

const PHOTOS = ["startups-founders-approch", "businesses-brands-approach", "scale-ups-enterprise-approch", "agencies-studios-hero-image"];

/** One photo stays in view and changes with the group that is being read. On phones every group has its own photo. */
export default function Audience() {
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [near, setNear] = useState(false); // the hidden photos load just before the section is reached

  useEffect(() => {
    const rows = [...(list.current?.children ?? [])];
    const watch = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(rows.indexOf(e.target))),
      { rootMargin: "-48% 0px -48% 0px" },
    );
    rows.forEach((row) => watch.observe(row));
    const early = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setNear(true);
      early.disconnect();
    }, { rootMargin: "900px 0px" });
    if (list.current) early.observe(list.current);
    return () => {
      watch.disconnect();
      early.disconnect();
    };
  }, []);

  return (
    <section className={s.who} id="who">
      <Container>
        <div className={s.title}>
          <h2>Built for Every Stage of <span className="highlight">Growth.</span></h2>
          <p className={s.sub}>Different goals. Different challenges. The same engineering mindset.</p>
        </div>
        <div className={s.whoGrid}>
          <div className={s.frame} aria-hidden="true">
            {PHOTOS.map((photo, i) => (
              <Image key={photo} src={`/images/${photo}.webp`} alt="" fill sizes="(max-width: 1023px) 1px, 620px" loading={near ? "eager" : "lazy"} data-on={i <= active || undefined} />
            ))}
          </div>
          <ul ref={list} className={s.rows}>
            {AUDIENCES.map((a, i) => (
              <li key={a.title} data-on={i === active || undefined} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)} onFocus={() => setActive(i)}>
                <div className={s.small}>
                  <Image src={`/images/${PHOTOS[i]}.webp`} alt="" fill sizes="(max-width: 1023px) 92vw, 1px" />
                </div>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
                <Link className={s.link} href={a.href}>
                  {a.link}<span className="sr-only"> for {a.title}</span>
                  <ArrowRight aria-hidden="true" strokeWidth={2} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
