"use client";

import { useEffect, useState } from "react";

/** Table of contents beside a long text. It marks the part that is being read. */
export default function Contents({ items }: { items: { id: string; title: string }[] }) {
  const [now, setNow] = useState(items[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setNow(e.target.id)), { rootMargin: "-12% 0px -70% 0px" });
    items.forEach(({ id }) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [items]);
  return (
    <div role="navigation" className="toc" aria-labelledby="toc">
      <p id="toc">Table of Contents</p>
      <ol>{items.map(({ id, title }) => <li key={id}><a href={`#${id}`} aria-current={now === id ? "true" : undefined}>{title}</a></li>)}</ol>
    </div>
  );
}
