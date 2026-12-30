import Container from "./Container";
import Heading from "./Heading";
import { EarlyProductArt, GrowingProductArt, UnderPressureArt } from "./ScreenArt";
import Drawing from "./art/Drawing";
import { TickLines } from "./art/parts";
import { sectionArt } from "./art/topics";

interface Props {
  title: string;
  subtitle?: string;
  steps: { stage: string; tagline: string }[];
  bgcolor?: string;
  painPoints: { text: string }[];
  painPointsLabel?: string;
  bannerTitle: string;
  bannerText?: string;
}

const PICTURES = [EarlyProductArt, GrowingProductArt, UnderPressureArt];

/** Signs of a problem at the left, how it grows at the right, the answer in a dark band. */
export default function SystemEvolutionSection({ title, subtitle, steps, bgcolor = "bg-surface", painPoints, painPointsLabel, bannerTitle, bannerText }: Props) {
  return (
    <section className={`${bgcolor} section-gap overflow-hidden`}>
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Heading heading={title} centerHeading={false} preventGap />
            {subtitle && <p className="subheading mt-4 max-w-2xl">{subtitle}</p>}
            <p className="mt-8 border-b-[3px] border-primary pb-3 font-display text-lg font-bold text-ink sm:text-2xl">{painPointsLabel}</p>
            <TickLines items={painPoints.map((p) => p.text)} negative />
          </div>
          <ol className="dw-worse">
            {steps.map((s, i) => {
              const Picture = PICTURES[i % PICTURES.length];
              return (
                <li key={s.stage} className="dw-rise" style={{ "--i": i } as React.CSSProperties}>
                  <span aria-hidden="true" className="dw-no">{i + 1}</span>
                  <div className="min-w-0">
                    <h3 className="card-title">{s.stage}</h3>
                    <p className="card-description max-w-[34ch]">{s.tagline}</p>
                  </div>
                  <Picture className="h-auto w-[110px] sm:w-44 xl:w-[210px]" />
                </li>
              );
            })}
          </ol>
        </div>
        <div className="relative isolate mt-10 overflow-hidden rounded-3xl bg-gradient-to-r from-[#0f2a17] via-[#14381d] to-[#1d5a1f] px-7 py-8 text-white sm:px-10 lg:mt-14 lg:min-h-[176px] lg:content-center">
          <div className="lg:pr-[33%]">
            <p className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">{bannerTitle}</p>
            {bannerText && <p className="mt-2 text-base text-white/90">{bannerText}</p>}
          </div>
          <div className="dw-bandart"><Drawing art={sectionArt(bannerTitle, bannerText)} /></div>
        </div>
      </Container>
    </section>
  );
}
