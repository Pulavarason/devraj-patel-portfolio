import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/content/galleries";
import { photo } from "@/lib/photo";
import { Gallery } from "@/components/gallery/Gallery";
import { Lines } from "@/components/motion/Reveal";
import { Fill } from "@/components/sections/Photo";
import { TransitionLink } from "@/components/motion/TransitionLink";

type Props = { params: Promise<{ category: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ category: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCategory((await params).category);
  if (!c) return {};
  return { title: c.title, description: c.line, alternates: { canonical: `/portfolio/${c.slug}` }, openGraph: { title: `${c.title} by Devraj Patel`, images: [photo(c.cover).src] } };
}

export default async function CategoryPage({ params }: Props) {
  const c = getCategory((await params).category);
  if (!c) notFound();
  const next = categories[(categories.indexOf(c) + 1) % categories.length];
  return (
    <>
      <div className="wrap pb-16 pt-32 md:pb-28 md:pt-40">
        <Lines as="h1" lines={c.title.split(" ")} className="display text-[clamp(2.6rem,12vw,13rem)]" />
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-graphite pt-6">
          <p className="italic-voice text-2xl text-silver md:text-3xl">{c.line}</p>
          <nav aria-label="Categories">
            <ul className="flex flex-wrap gap-x-5">
              {categories.map((o) => (
                <li key={o.slug}><TransitionLink href={`/portfolio/${o.slug}`} aria-current={o.slug === c.slug ? "page" : undefined} className={`link small inline-block py-2 ${o.slug === c.slug ? "!text-ivory !bg-[length:100%_1px]" : ""}`}>{o.title}</TransitionLink></li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <Gallery key={c.slug} shots={c.shots} />
      <TransitionLink href={`/portfolio/${next.slug}`} data-cursor="Enter" className="hoverable relative mt-32 block h-[70svh] md:mt-48">
        <span className="frame block h-full"><Fill file={next.cover} alt="" sizes="100vw" /></span>
        <span className="absolute inset-0 bg-obsidian/45" />
        <span className="absolute inset-0 grid place-content-center px-6 text-center">
          <span className="wide text-sm text-silver">Next gallery</span>
          <span className="display mt-3 text-[clamp(2.4rem,9vw,9rem)]">{next.title}</span>
        </span>
      </TransitionLink>
    </>
  );
}
