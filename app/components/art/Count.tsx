"use client";

import CountUp from "react-countup";

/** A figure that counts up once, when the visitor reaches it. */
export default function Count({ to }: { to: number }) {
  return <CountUp end={to} duration={1.2} enableScrollSpy scrollSpyOnce useEasing />;
}
