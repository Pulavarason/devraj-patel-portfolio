import { about } from "@/content/about";
import { site } from "@/content/site";
import { Fill } from "./Photo";
import { Lines, Mask } from "@/components/motion/Reveal";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Magnetic } from "@/components/motion/Magnetic";

export function About({ teaser = false }: { teaser?: boolean }) {
  return (
    <section aria-label={`About ${site.name}`} className={`wrap grid gap-10 md:grid-cols-12 md:gap-16 ${teaser ? "py-28 md:py-44" : "pb-28 pt-28"}`}>
      <figure className="md:col-span-6">
        <Mask className="frame aspect-[2/3] max-h-[105svh] w-full">
          <div className="relative h-full w-full"><Fill file={about.portrait} alt={about.portraitAlt} sizes="(max-width:768px) 100vw, 50vw" priority={!teaser} /></div>
        </Mask>
        {about.portraitIsPlaceholder && <figcaption className="small mt-3">Placeholder image. Devraj&apos;s portrait goes here.</figcaption>}
      </figure>
      <div className="md:col-span-6 md:self-center">
        <Lines as={teaser ? "h2" : "h1"} lines={["Behind", "the lens."]} indent={["0", ".9em"]} className="display text-[clamp(3.2rem,7.6vw,8rem)]" />
        <p className="italic-voice mt-10 text-2xl leading-snug text-ivory md:text-4xl">{about.lead}</p>
        <dl className="mt-10 divide-y divide-graphite border-y border-graphite">
          {(teaser ? about.sections.slice(0, 1) : about.sections).map((s) => (
            <div key={s.title} className="grid gap-3 py-6 sm:grid-cols-[9rem_1fr]">
              <dt className="title text-2xl">{s.title}</dt>
              <dd className="lede">{s.body}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8">
          <Magnetic>
            <TransitionLink href={teaser ? "/about" : "/contact"} className="btn">{teaser ? "About me" : "Start a project"}</TransitionLink>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
