"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { home } from "@/content/home";
import { photo } from "@/lib/photo";
import { Fill } from "@/components/sections/Photo";

const n = home.noticing;

export function Noticing() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);

    // 1. Begin close on a detail, then step back until the whole frame is visible.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".n-stage", start: "top top", end: "+=220%", pin: true, scrub: 0.6, anticipatePin: 1 } });
      // Upright screens show the whole landscape frame at the end, so they start much closer.
      const upright = window.matchMedia("(orientation: portrait)").matches;
      tl.fromTo(".n-photo", { scale: upright ? 4.2 : 2.6 }, { scale: 1, ease: "power1.inOut", duration: 3 }, 0)
        .fromTo(".n-window", { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: upright ? "inset(0% 0% 0% 0%)" : "inset(12% 8% 12% 8%)", duration: 1.2, ease: "power2.inOut" }, 1.8)
        .fromTo(".n-l1", { xPercent: 0 }, { xPercent: -1.5, duration: 3, ease: "none" }, 0)
        .fromTo(".n-l2", { xPercent: 0 }, { xPercent: 1.5, duration: 3, ease: "none" }, 0)
        .fromTo(".n-note", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, 2.6);

      // 2. Split screen drifting in opposite directions.
      gsap.fromTo(".n-left img", { yPercent: -8, scale: 1.18 }, { yPercent: 8, scale: 1.18, ease: "none", scrollTrigger: { trigger: ".n-split", scrub: true } });
      gsap.fromTo(".n-right img", { yPercent: 8, scale: 1.18 }, { yPercent: -8, scale: 1.18, ease: "none", scrollTrigger: { trigger: ".n-split", scrub: true } });
      gsap.fromTo(".n-word", { backgroundPositionY: "20%" }, { backgroundPositionY: "80%", ease: "none", scrollTrigger: { trigger: ".n-wordwrap", scrub: true } });
    });

    // 3. Horizontal story (desktop). Phones swipe it natively.
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const track = root.current!.querySelector<HTMLElement>(".n-track")!;
      const view = root.current!.querySelector<HTMLElement>(".n-story")!;
      view.style.overflow = "hidden";
      const distance = () => Math.max(0, track.scrollWidth - view.clientWidth);
      const move = gsap.to(track, { x: () => -distance(), ease: "none", scrollTrigger: { trigger: view, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } });
      gsap.utils.toArray<HTMLElement>(".n-card").forEach((card) => {
        gsap.fromTo(card.querySelector("img"), { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: { trigger: card, containerAnimation: move, start: "left right", end: "center center", scrub: true } });
      });
      return () => { view.style.overflow = ""; };
    });
    return () => mm.revert();
  }, []);

  
  return (
    <section ref={root} aria-labelledby="noticing-title" className="mt-28 md:mt-40">
      <div className="n-stage relative h-svh overflow-hidden">
        <div className="n-window absolute inset-0 motion-reduce:opacity-60">
          <div className="n-photo absolute inset-0 portrait:bottom-auto portrait:top-[calc(50%-33.34vw)] portrait:h-[66.67vw]" style={{ transformOrigin: `${n.focus.x}% ${n.focus.y}%` }}>
            <Fill file={n.wide} alt={n.wideAlt} sizes="(max-width:700px) 250vw, 100vw" position={`${n.focus.x}% ${n.focus.y}%`} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/30 to-obsidian/20" />
        </div>
        <h2 id="noticing-title" aria-label="Photography is the art of noticing." className="display pointer-events-none relative flex h-full flex-col justify-end pb-[12svh] text-[clamp(1.75rem,8.2vw,10rem)] max-md:text-[7.8vw] [text-shadow:0_2px_40px_rgb(8_8_8/.8)]">
          <span aria-hidden className="n-l1 block whitespace-nowrap pl-[var(--gutter)]">Photography is</span>
          <span aria-hidden className="n-l2 block whitespace-nowrap pr-[var(--gutter)] text-right italic">the art of noticing.</span>
        </h2>
        <p className="n-note small wrap absolute inset-x-0 bottom-5 text-center !text-silver">Step back far enough and the detail finds its place in the frame.</p>
      </div>

      <div className="n-split mt-24 grid grid-cols-2 gap-2 md:gap-4">
        <div className="n-left frame h-[65svh] md:h-[110svh]"><Fill file={n.split.left} alt="Woman looking out from behind a blue door" sizes="50vw" /></div>
        <div className="n-right frame mt-20 h-[65svh] md:mt-48 md:h-[110svh]"><Fill file={n.split.right} alt="Repeating curved balconies in black and white" sizes="50vw" /></div>
      </div>

      <div className="n-wordwrap wrap py-20 md:py-32">
        <p aria-hidden className="n-word display bg-cover bg-center text-center text-[23vw] leading-[.95] text-transparent brightness-150 [-webkit-background-clip:text] [background-clip:text]"
          style={{ backgroundImage: `url(/_next/image?url=${encodeURIComponent(photo(n.wordFill).src)}&w=1920&q=82)`, backgroundSize: "120% auto" }}>
          Notice
        </p>
        <p className="lede mx-auto mt-8 text-center">Five small things, seen slowly.</p>
      </div>

      <div className="n-story no-scrollbar flex items-center overflow-x-auto min-[900px]:h-svh">
        <ol className="n-track flex w-max items-end gap-5 px-[var(--gutter)] min-[900px]:gap-[8vw]">
          {n.story.map((s, i) => {
            const p = photo(s.file);
            const tall = p.height > p.width;
            return (
              <li key={s.file} className={`n-card shrink-0 ${tall ? "w-[68vw] min-[900px]:w-[min(30vw,48svh)]" : "w-[82vw] min-[900px]:w-[min(56vw,100svh)]"} ${i % 2 ? "min-[900px]:mb-[10svh]" : ""}`}>
                <figure>
                  <div className="frame" style={{ aspectRatio: tall ? "3 / 4" : "3 / 2" }}><Fill file={s.file} alt={s.line} sizes="(max-width:900px) 82vw, 56vw" /></div>
                  <figcaption className="italic-voice mt-4 max-w-[30ch] text-xl text-silver md:text-2xl">{s.line}</figcaption>
                </figure>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
