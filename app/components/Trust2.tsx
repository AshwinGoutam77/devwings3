import Container from "./Container";
import Heading from "./Heading";
import Count from "./art/Count";
import Drawing from "./art/Drawing";
import { globe, pairs, stack, years } from "./art/scenes";

const LOGOS = [
  ["kpi", "KPI Mining Solutions"], ["big-bang", "Big Bang"], ["promotex", "Promotex"], ["watec", "Watec"], ["wcg", "World Caregivers"],
  ["tefron", "Tefron"], ["vetradent", "Vetradent"], ["pip-pip-yalah", "Pip Pip Yalah"], ["metro-test", "Metrotest"],
];

const STATS = [
  { value: 80, label: "Client partnerships", art: pairs() },
  { value: 18, label: "Years of engineering experience, led by our founder", art: years() },
  { value: 10, label: "Countries served", art: globe() },
];

const Figure = ({ value }: { value: number }) => (
  <div className="dw-num font-display">
    <span className="sr-only">{value}+</span>
    <span aria-hidden="true"><Count to={value} /><i>+</i></span>
  </div>
);

/** Company figures, each with a small picture of what it counts, and the client logos. */
export default function Trust2() {
  return (
    <section className="section-gap overflow-hidden bg-white">
      <Container>
        <div className="dw-trh">
          <Heading centerHeading={false} preventGap heading='Trusted by Ambitious <span class="highlight">Teams.</span>' />
          <Heading centerHeading={false} preventGap subheading="From startups and founders to established businesses, we partner with teams that expect more from technology." />
        </div>
        <div className="dw-trg dw-rise">
          <div className="dw-trm">
            <div className="dw-tx"><Figure value={200} /><p>Digital solutions delivered</p></div>
            <Drawing art={stack()} />
          </div>
          <ul className="dw-trl">
            {STATS.map((s) => <li key={s.label}><Figure value={s.value} /><p>{s.label}</p><Drawing art={s.art} /></li>)}
          </ul>
        </div>
        <ul className="dw-wall" aria-label="Clients">
          {LOGOS.map(([file, name], i) => (
            <li key={file} style={{ "--i": i } as React.CSSProperties}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/logos/${file}.webp`} alt={name} title={name} loading="lazy" draggable={false} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
