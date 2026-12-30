import Image from "next/image";
import ApplyButton from "./careers/ApplyButton";
import { Head, Shell, type BlockProps } from "./doc/blocks";
import { FigureStrip } from "./doc/special";

/** Team photo and company figures on the careers page. */
export default function CompanyOverviewSection({ s, tone }: BlockProps) {
  return (
    <Shell tone={tone}>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Head s={s} align="left" gap={false} />
          <div className="mt-8"><ApplyButton>Submit Your Profile</ApplyButton></div>
        </div>
        <div className="shape-backdrop">
          <Image src="/images/careers-team.webp" alt="" width={720} height={440} sizes="(min-width:1024px) 45vw, 90vw" className="mx-auto h-auto max-h-110 w-auto object-contain mix-blend-darken" />
        </div>
      </div>
      <FigureStrip items={s.items!} />
    </Shell>
  );
}
