import { drawing } from "../../components/site/iso/files.js";

/* The drawings of the website. Each one is made once, when it is first asked for or during the build, and is then a plain picture file. */
export const dynamic = "force-static";
export const generateStaticParams = () => [];

export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const svg = drawing((await params).name);
  if (!svg) return new Response("Not found", { status: 404 });
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=86400, stale-while-revalidate=2592000" } });
}
