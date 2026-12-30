import type { CSSProperties } from "react";
import type { Art } from "./kit";

/** Shows a drawing. It plays once when it comes into view (see Watch). The text beside it carries the meaning, so screen readers skip it. */
export default function Drawing({ art, className = "", play = true, style }: { art: Art; className?: string; play?: boolean; style?: CSSProperties }) {
  return (
    <svg
      viewBox={art.box} fill="none" aria-hidden="true" focusable="false" style={style}
      className={`dw-art ${play ? "dw-anim" : ""} ${art.cls ? `dw-${art.cls}` : ""} ${className}`}
      dangerouslySetInnerHTML={{ __html: art.body }}
    />
  );
}
