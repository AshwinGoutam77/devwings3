import Image, { type ImageProps } from "next/image";
import s from "./home6.module.css";

const PARTS = 7;

/** One picture cut into strips that slide together while scrolling. */
export default function Sliced({ alt, across = false, className, ...image }: ImageProps & { across?: boolean }) {
  return (
    <div className={`${s.sliced} ${className ?? ""}`} data-across={across || undefined}>
      {Array.from({ length: PARTS }, (_, i) => {
        const start = (i / PARTS) * 100, end = 100 - ((i + 1) / PARTS) * 100 - 0.1;
        const clip = across ? `inset(${start}% 0 ${end}% 0)` : `inset(0 ${end}% 0 ${start}%)`;
        const away = (i % 2 ? -1 : 1) * (16 + ((i * 5) % 4) * 9);
        return (
          <div key={i} style={{ clipPath: clip, "--away": `${away}%` } as React.CSSProperties}>
            <Image {...image} alt={i ? "" : alt} />
          </div>
        );
      })}
    </div>
  );
}
