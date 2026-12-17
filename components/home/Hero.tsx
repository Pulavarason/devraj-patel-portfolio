"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { Fill } from "@/components/sections/Photo";
import { Magnetic } from "@/components/motion/Magnetic";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { introDone } from "./Intro";

const ease = [0.77, 0, 0.18, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, 0.75]);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 40, damping: 20 }), py = useSpring(my, { stiffness: 40, damping: 20 });

  useEffect(() => {
    if (introDone()) { setReady(true); return; }
    const on = () => setReady(true);
    window.addEventListener("intro:done", on);
    return () => window.removeEventListener("intro:done", on);
  }, []);

  const line = (text: string, i: number, cls = "") => (
    <span className="block overflow-hidden pb-[.06em] pt-[.03em]">
      <motion.span data-reveal className={`block whitespace-nowrap ${cls}`} initial={{ y: "110%" }} animate={ready ? { y: "0%" } : undefined}
        transition={{ duration: 1.2, ease, delay: 0.1 + i * 0.12 }}>{text}</motion.span>
    </span>
  );

  return (
    <section ref={ref} className="relative h-svh min-h-[36rem] overflow-hidden"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        mx.set((e.clientX / window.innerWidth - 0.5) * -22);
        my.set((e.clientY / window.innerHeight - 0.5) * -16);
      }}>
      <motion.div className="absolute inset-0" style={{ y }}>
        <motion.div className="absolute -inset-4" style={{ x: px, y: py }}>
          <motion.div className="absolute inset-0" initial={{ scale: 1.08 }} animate={ready ? { scale: 1 } : undefined} transition={{ duration: 9, ease: "easeOut" }}>
            <Fill file={home.hero} alt={home.heroAlt} sizes="100vw" priority />
          </motion.div>
        </motion.div>
      </motion.div>
      <motion.div aria-hidden className="absolute inset-0 bg-obsidian" style={{ opacity: dim }} />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-obsidian/70 to-transparent" />

      <motion.div className="wrap absolute inset-x-0 bottom-0 pb-7" style={{ y: textY }}>
        <h1 className="display text-[clamp(2.6rem,min(11vw,21svh),13.5rem)] max-md:text-[12.6vw]" aria-label="Frames that feel forever.">
          <span aria-hidden>
            {line("Frames that", 0)}
            {line("feel forever.", 1, "md:pl-[.8em] italic")}
          </span>
        </h1>
        <motion.div data-reveal className="mt-7 flex flex-col gap-6 border-t border-ivory/25 pt-6 md:flex-row md:items-center md:justify-between"
          initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : undefined} transition={{ delay: 0.8, duration: 1 }}>
          <p className="wide max-w-[34ch] text-sm uppercase leading-relaxed text-silver">A personal photography portfolio by {site.name}.</p>
          <div className="flex flex-wrap items-center gap-3">
            <Magnetic><TransitionLink href="/portfolio" className="btn btn-solid">Explore portfolio</TransitionLink></Magnetic>
            <Magnetic><TransitionLink href="/about" className="btn">About me</TransitionLink></Magnetic>
          </div>
          <a href="#exhibition" className="hidden min-h-11 items-center gap-2 text-sm text-silver lg:flex">
            Scroll
            <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2 }}><ArrowDown size={16} strokeWidth={1.2} /></motion.span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
