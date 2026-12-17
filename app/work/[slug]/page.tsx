import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { photo } from "@/lib/photo";
import { Fill } from "@/components/sections/Photo";
import { Lines } from "@/components/motion/Reveal";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Gallery } from "@/components/gallery/Gallery";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, alternates: { canonical: `/work/${p.slug}` }, openGraph: { title: `${p.title} by Devraj Patel`, images: [photo(p.cover).src] } };
}

export default async function ProjectPage({ params }: Props) {
  const slug = (await params).slug;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  return (
    <article>
      <div className="relative h-svh min-h-[34rem]">
        <Fill file={p.cover} alt={`Cover photograph for ${p.title}`} sizes="100vw" priority />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-obsidian/40" />
        <div className="wrap absolute inset-x-0 bottom-0 pb-8"><Lines as="h1" lines={[p.title]} className="title text-[clamp(2.8rem,11vw,12rem)] italic" /></div>
      </div>
      <div className="wrap grid gap-8 py-20 md:grid-cols-12 md:py-32">
        <dl className="small flex gap-12 md:col-span-4 md:flex-col md:gap-5">
          <div><dt>Category</dt><dd className="mt-1 text-lg text-ivory">{p.category}</dd></div>
          <div><dt>Year</dt><dd className="mt-1 text-lg text-ivory">{p.year}</dd></div>
        </dl>
        <p className="italic-voice text-2xl leading-snug md:col-span-7 md:text-4xl">{p.summary}</p>
      </div>
      <Gallery key={p.slug} shots={p.images.map((file, n) => ({ file, caption: `${p.title}, plate ${n + 1}` }))} />
      <div className="wrap mt-32 flex flex-wrap items-end justify-between gap-8 border-t border-graphite py-16">
        <TransitionLink href="/work" className="btn">All selected works</TransitionLink>
        <TransitionLink href={`/work/${next.slug}`} className="text-right">
          <span className="small block">Next project</span>
          <span className="link title text-4xl italic md:text-7xl">{next.title}</span>
        </TransitionLink>
      </div>
    </article>
  );
}
