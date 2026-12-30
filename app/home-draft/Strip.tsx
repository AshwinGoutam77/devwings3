"use client";

import { useRef, type ReactNode } from "react";
import { calm } from "./kit";
import s from "./home.module.css";

/** Sideways strip: touch, trackpad, keyboard or the two buttons. */
export default function Strip({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const go = (n: number) => ref.current!.scrollBy({ left: n * ref.current!.clientWidth * 0.6, behavior: calm() ? "auto" : "smooth" });
  return (
    <>
      <ul ref={ref} className={s.strip} tabIndex={0} aria-label={label}>{children}</ul>
      <div className={s.stripNav}><button type="button" onClick={() => go(-1)}>Back</button><button type="button" onClick={() => go(1)}>More concepts</button></div>
    </>
  );
}
