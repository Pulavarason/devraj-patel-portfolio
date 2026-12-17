"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { site } from "@/content/site";
import { home } from "@/content/home";
import { useSite } from "@/components/motion/Providers";
import { Fill } from "@/components/sections/Photo";

export function introDone() {
  return document.documentElement.classList.contains("seen-intro") || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [gone, setGone] = useState(false);
  const { lock } = useSite();

  useEffect(() => {
    if (introDone()) { setGone(true); return; }
    lock(true);
    let locked = true;
    const release = () => { if (locked) { locked = false; lock(false); } };
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      try { sessionStorage.setItem("dp-intro", "1"); } catch {}
      document.documentElement.classList.add("seen-intro");
      window.dispatchEvent(new Event("intro:done"));
      release();
      setGone(true);
    };
    const ctx = gsap.context(() => {
      tl.current = gsap.timeline({ onComplete: finish, defaults: { ease: "expo.out" } })
        .fromTo(".i-letter", { yPercent: 110, opacity: 1 }, { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.04 }, 0.2)
        .fromTo(".i-role", { opacity: 0, letterSpacing: "0.3em" }, { opacity: 1, letterSpacing: "0.04em", duration: 1.2 }, 0.8)
        .fromTo(".i-line", { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "expo.inOut" }, 0.9)
        .fromTo(".i-photo", { clipPath: "inset(50% 0% 50% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" }, 2.1)
        .fromTo(".i-photo img", { scale: 1.3 }, { scale: 1.08, duration: 1.8 }, 2.1)
        .to(".i-words", { opacity: 0, y: -24, duration: 0.5, ease: "power2.in" }, 2.6)
        .to(root.current, { opacity: 0, duration: 0.6, ease: "power2.inOut" }, 3.4);
    }, root);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && finish();
    window.addEventListener("keydown", esc);
    return () => { ctx.revert(); window.removeEventListener("keydown", esc); release(); };
  }, [lock]);

  if (gone) return null;

  return (
    <div ref={root} className="intro fixed inset-0 z-[200] bg-obsidian">
      <div className="i-photo absolute inset-0" style={{ clipPath: "inset(50% 0 50% 0)" }}>
        <Fill file={home.hero} alt="" sizes="100vw" priority />
        <div className="absolute inset-0 bg-obsidian/40" />
      </div>
      <div className="i-words wrap relative flex h-full flex-col items-center justify-center text-center">
        <p className="display flex flex-wrap justify-center gap-x-[.28em] text-[clamp(3rem,10vw,9rem)]" aria-label={site.name}>
          {site.name.split(" ").map((word) => (
            <span key={word} aria-hidden className="inline-flex overflow-hidden pt-[.05em]">
              {word.split("").map((c, i) => <span key={i} className="i-letter inline-block opacity-0">{c}</span>)}
            </span>
          ))}
        </p>
        <div className="i-line my-5 h-px w-screen origin-left scale-x-0 bg-silver/70" />
        <p className="i-role wide text-sm uppercase text-silver opacity-0 md:text-base">{site.role}</p>
      </div>
      <button type="button" className="link small absolute bottom-6 right-6 min-h-11" onClick={() => tl.current?.progress(1)}>Skip intro</button>
    </div>
  );
}

