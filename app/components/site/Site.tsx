import type { ReactNode } from "react";
import "./base.css";
import "./site.css";
import Behaviour from "./Behaviour";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

/* Tells the styles, before the first paint, whether things may move. Without scripts neither class is set and everything is open. */
const STATE = "document.currentScript.parentElement.classList.add(matchMedia('(prefers-reduced-motion:reduce)').matches?'still':'js')";

/** Frame of every live page: header, page, footer. All styles of the design are inside .dx. */
export default function Site({ children }: { children: ReactNode }) {
  return (
    <div className="dx" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: STATE }} />
      <SiteHeader />
      {children}
      <SiteFooter />
      <Behaviour />
    </div>
  );
}
