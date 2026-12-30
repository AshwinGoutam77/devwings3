import type { Trail } from "@/utils/doc";
import { A } from "./ui";

/** The way back up, above the title of an inner page */
export function Crumbs({ trail }: { trail: Trail }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="xbc">
        {trail.map(([name, href], i) => <li key={href}>{i > 0 && <span aria-hidden="true">/</span>}{i === trail.length - 1 ? <span aria-current="page">{name}</span> : <A href={href}>{name}</A>}</li>)}
      </ol>
    </nav>
  );
}
