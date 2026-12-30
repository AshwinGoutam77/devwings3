import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "../Breadcrumbs";
import Container from "../Container";
import { twoTone } from "@/utils/twoTone";

type HeroProps = {
  image: string;
  title: string;
  text: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
};

export default function BlogHero({ image, title, text, category, date, readTime, author }: HeroProps) {
  return (
    <>
      <Breadcrumbs />
      <section className="pb-12 pt-8 md:pb-16 md:pt-10">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <Link href="/insights" className="inline-block rounded-lg bg-primary/10 px-3.5 py-1.5 text-sm font-semibold text-primary transition-colors hover:bg-hover">{category}</Link>
            <h1 className="hero-title mt-5" dangerouslySetInnerHTML={{ __html: twoTone(title) }} />
            <p className="intro mx-auto max-w-2xl">{text}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-[15px] text-ink">
              <span className="flex items-center gap-2.5 font-semibold">
                <Image src="/images/founder.webp" alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover" />
                {author}
              </span>
              <span className="border-l border-gray-300 pl-5">{date}</span>
              <span className="border-l border-gray-300 pl-5">{readTime}</span>
            </div>
          </div>
          <div className="relative mt-9 aspect-[16/10] overflow-hidden rounded-3xl md:aspect-[21/9]">
            <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
          </div>
        </Container>
      </section>
    </>
  );
}
