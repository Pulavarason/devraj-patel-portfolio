"use client";
import dynamic from "next/dynamic";
import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { categories } from "@/content/galleries";
import { photo } from "@/lib/photo";
import { Fill } from "@/components/sections/Photo";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Lines } from "@/components/motion/Reveal";
import { useSite } from "@/components/motion/Providers";

const Hall = dynamic(() => import("./Hall"), { ssr: false });

class Fallback extends Component<{ children: React.ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export function Exhibition() {
  const { go } = useSite();
  const [mode, setMode] = useState<"strip" | "hall">("strip");
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [front, setFront] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const spin = useRef({ target: 0, current: 0, dragging: false, moved: 0, lastX: 0, hover: -1 });
  const n = categories.length;
  const step = (Math.PI * 2) / n;

  const items = useMemo(() => categories.map((c) => {
    const p = photo(c.cover);
    return { slug: c.slug, title: c.title, ratio: p.width / p.height, src: `/_next/image?url=${encodeURIComponent(p.src)}&w=1080&q=82` };
  }), []);

  // The 3D hall is for larger screens with a mouse; touch devices get a native swipe gallery.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const canvas = document.createElement("canvas");
    const gl = !!canvas.getContext("webgl2");
    const apply = () => setMode(mq.matches && gl ? "hall" : "strip");
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const a = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "800px" });
    const b = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    a.observe(el); b.observe(el);
    return () => { a.disconnect(); b.disconnect(); };
  }, [mode]);

  const turn = (d: number) => { spin.current.target = (Math.round(spin.current.target / step) + d) * step; };
  const current = categories[front];

  return (
    <section id="exhibition" className="pt-28 md:pt-40" aria-labelledby="exhibition-title">
      <div className="wrap grid gap-6 md:grid-cols-12 md:items-end">
        <div id="exhibition-title" className="md:col-span-8">
          <Lines lines={["The exhibition"]} className="display text-[clamp(2.4rem,7.4vw,7.5rem)]" />
        </div>
        <p className="lede md:col-span-4">{mode === "hall" ? "Drag to walk the room. Choose a photograph to enter its gallery." : "Swipe through the rooms. Tap a photograph to enter."}</p>
      </div>

      {mode === "hall" ? (
        <div ref={stage} className="relative mt-6">
          <div data-cursor="Drag" className="h-[82svh] min-h-[34rem] touch-pan-y select-none"
            onPointerDown={(e) => { const s = spin.current; s.dragging = true; s.moved = 0; s.lastX = e.clientX; }}
            onPointerMove={(e) => {
              const s = spin.current;
              if (!s.dragging) return;
              const dx = e.clientX - s.lastX;
              s.lastX = e.clientX; s.moved += Math.abs(dx);
              s.target -= dx * 0.0022;
            }}
            onPointerUp={() => { const s = spin.current; s.dragging = false; if (s.moved >= 8) s.target = Math.round(s.target / step) * step; }}
            onPointerLeave={() => { const s = spin.current; if (s.dragging) { s.dragging = false; s.target = Math.round(s.target / step) * step; } }}>
            {near && (
              <Fallback onFail={() => setMode("strip")}>
                <Suspense fallback={<p className="small grid h-full place-items-center">Hanging the photographs…</p>}>
                  <Hall items={items} spin={spin} active={visible} onOpen={(slug) => go(`/portfolio/${slug}`)} onFront={setFront} />
                </Suspense>
              </Fallback>
            )}
          </div>
          <div className="wrap pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4">
            <button type="button" aria-label="Previous category" className="btn pointer-events-auto !min-h-12 !w-12 !px-0" onClick={() => turn(-1)}><ChevronLeft size={18} strokeWidth={1.3} /></button>
            <div className="text-center" aria-live="polite">
              <TransitionLink href={`/portfolio/${current.slug}`} className="title pointer-events-auto text-4xl italic lg:text-6xl">{current.title}</TransitionLink>
              <p className="small mt-2">{current.line}</p>
            </div>
            <button type="button" aria-label="Next category" className="btn pointer-events-auto !min-h-12 !w-12 !px-0" onClick={() => turn(1)}><ChevronRight size={18} strokeWidth={1.3} /></button>
          </div>
        </div>
      ) : (
        <div ref={stage}>
          <ul className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)]">
            {categories.map((c) => (
              <li key={c.slug} className="w-[76vw] max-w-sm shrink-0 snap-start">
                <TransitionLink href={`/portfolio/${c.slug}`} className="block">
                  <span className="frame block aspect-[3/4]"><Fill file={c.cover} alt="" sizes="(max-width:640px) 76vw, 384px" /></span>
                  <span className="title mt-4 block text-3xl italic">{c.title}</span>
                  <span className="small mt-1 block">{c.line}</span>
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>
      )}

      <ul className="wrap mt-16 flex flex-wrap items-baseline justify-center gap-x-8 gap-y-2 border-y border-graphite py-8">
        {categories.map((c) => (
          <li key={c.slug}><TransitionLink href={`/portfolio/${c.slug}`} className="link title inline-block py-1 text-2xl md:text-3xl">{c.title}</TransitionLink></li>
        ))}
      </ul>
    </section>
  );
}
