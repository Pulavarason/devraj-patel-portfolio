import type { Metadata } from "next";
import { categories } from "@/content/galleries";
import { Fill } from "@/components/sections/Photo";
import { Lines, Mask } from "@/components/motion/Reveal";
import { TransitionLink } from "@/components/motion/TransitionLink";

export const metadata: Metadata = { title: "Portfolio", description: "Photography galleries by Devraj Patel.", alternates: { canonical: "/portfolio" } };

const place = ["md:col-span-7", "md:col-span-5 md:mt-40", "md:col-span-5 md:-mt-10", "md:col-span-7 md:mt-24"];

export default function Portfolio() {
  return (
    <div className="wrap pb-32 pt-36">
      <Lines as="h1" lines={["Portfolio"]} className="display text-[clamp(3.4rem,15vw,15rem)]" />
      <p className="lede mt-6">Choose a room. Each gallery opens on its own wall.</p>
      <ul className="mt-16 grid gap-16 md:grid-cols-12 md:gap-x-10 md:gap-y-24">
        {categories.map((c, i) => (
          <li key={c.slug} className={place[i % place.length]}>
            <TransitionLink href={`/portfolio/${c.slug}`} className="hoverable block" data-cursor="Enter">
              <Mask><span className={`frame block ${i % 4 === 0 || i % 4 === 3 ? "aspect-[4/3]" : "aspect-[3/4]"}`}><Fill file={c.cover} alt="" sizes="(max-width:768px) 100vw, 55vw" priority={i < 2} /></span></Mask>
              <span className="title relative z-10 -mt-[.55em] block pl-3 text-[clamp(2.4rem,5vw,5rem)] italic [text-shadow:0_2px_24px_rgb(8_8_8/.8)]">{c.title}</span>
              <span className="small mt-2 block pl-3">{c.line} {c.shots.length} photographs.</span>
            </TransitionLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
