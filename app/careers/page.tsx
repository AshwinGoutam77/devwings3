import type { Metadata } from "next";
import Image from "next/image";
import ApplyButton from "../components/site/ApplyButton";
import { Shell } from "../components/site/blocks";
import SitePage, { type Slots } from "../components/site/Page";
import Roles from "../components/site/Roles";
import { FigureStrip } from "../components/site/special";
import { rich } from "../components/site/ui";
import { docMeta, loadPage } from "@/utils/doc";

export const generateMetadata = async (): Promise<Metadata> => docMeta(await loadPage("/careers"));

const SLOTS: Slots = {
  "team photo and figures": ({ s, look }) => (
    <Shell look={look} name="bov">
      <div className="bog">
        <div>
          <h2>{s.title}</h2>
          {s.intro!.map((t) => <p key={t} className="xpa">{rich(t)}</p>)}
          <div className="a"><ApplyButton>Submit Your Profile</ApplyButton></div>
        </div>
        <Image src="/images/careers-team.webp" alt="" width={720} height={440} sizes="(min-width:1000px) 50vw, 100vw" />
      </div>
      <FigureStrip items={s.items!} />
    </Shell>
  ),
  // The six roles, with search and the application form
  cards: ({ look }) => <Shell look={{ ...look, ground: "ink" }} name="rls" id="roles"><Roles /></Shell>,
};

export default async function CareersPage() {
  return <SitePage page={await loadPage("/careers")} slots={SLOTS} />;
}
