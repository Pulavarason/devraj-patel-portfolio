"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/content/projects";
import { Fill } from "./Photo";
import { Lines } from "@/components/motion/Reveal";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Magnetic } from "@/components/motion/Magnetic";

/** Full-screen covers that slide over one another like pages of a publication. */
export function Works({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const slides = gsap.utils.toArray<HTMLElement>(".w-slide");
      slides.forEach((slide, i) => {
        const next = slides[i + 1];
        gsap.fromTo(slide.querySelector("img"), { yPercent: -6, scale: 1.14 }, { yPercent: 0, scale: 1, ease: "none", scrollTrigger: { trigger: slide, start: "top bottom", end: "top top", scrub: true } });
        if (!next) return;
        gsap.to(slide.querySelector(".w-inner"), { scale: 0.9, opacity: 0.25, ease: "none", scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-label="Selected works" className="pt-28 md:pt-40">
      <div className="wrap pb-12"><Lines as={heading} lines={["Selected works"]} className="display text-[clamp(2.4rem,7.4vw,7.5rem)]" /></div>
      {projects.map((p) => (
        <article key={p.slug} className="w-slide sticky top-0 h-svh min-h-[34rem] overflow-hidden bg-obsidian">
          <div className="w-inner absolute inset-0 origin-top">
            <TransitionLink href={`/work/${p.slug}`} tabIndex={-1} aria-hidden data-cursor="View" className="absolute inset-0 overflow-hidden">
              <Fill file={p.cover} alt="" sizes="100vw" />
            </TransitionLink>
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-obsidian/90 to-transparent" />
            <div className="wrap pointer-events-none absolute inset-x-0 bottom-0 grid gap-5 pb-8 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <h3 className="title text-[clamp(3rem,8vw,8rem)] italic">{p.title}</h3>
                <p className="wide mt-3 flex gap-6 text-sm text-silver"><span>{p.category}</span><span>{p.year}</span></p>
              </div>
              <p className="small !text-silver md:col-span-3">{p.summary}</p>
              <div className="pointer-events-auto md:col-span-2 md:text-right">
                <Magnetic><TransitionLink href={`/work/${p.slug}`} className="btn">View project<span className="sr-only">: {p.title}</span></TransitionLink></Magnetic>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
