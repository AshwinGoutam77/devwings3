import Link from "next/link";
import type { DocSection } from "@/utils/doc";
import { rich } from "@/utils/rich";
import { to } from "./links";
import d from "./draft.module.css";

/** Questions, then pages to read next. */
export default function Questions({ faq, next, children }: { faq: DocSection; next: DocSection; children?: React.ReactNode }) {
  return (
    <section className={`${d.sec} ${d.white}`}>
      <div className={d.wrap}>
        <div className={d.faqRow}>
          <div><h2>{faq.title}</h2>{children}</div>
          <div className={d.faqs}>
            {faq.faqs!.map((f, i) => <details key={f.question} name="draft-faq" open={i === 0}><summary>{f.question}<i aria-hidden="true" /></summary><p className={d.copy}>{rich(f.answer)}</p></details>)}
          </div>
        </div>
        <div className={d.next}>
          <h3>{next.title}</h3>
          <ul>{next.items!.map((i) => <li key={i.title}><Link href={to(i.href!)}><b>{i.title}</b><span>{i.text}</span></Link></li>)}</ul>
        </div>
      </div>
    </section>
  );
}
