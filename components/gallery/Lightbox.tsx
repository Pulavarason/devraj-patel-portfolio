"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import type { Shot } from "@/content/galleries";
import { photo } from "@/lib/photo";
import { useSite } from "@/components/motion/Providers";

export function Lightbox({ shots, index, onIndex, onClose }:
  { shots: Shot[]; index: number | null; onIndex: (i: number) => void; onClose: () => void }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>{index !== null && <Viewer key="viewer" shots={shots} index={index} onIndex={onIndex} onClose={onClose} />}</AnimatePresence>,
    document.body,
  );
}

function Viewer({ shots, index, onIndex, onClose }: { shots: Shot[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const { lock } = useSite();
  const [dir, setDir] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const dialog = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const shot = shots[index];
  const p = photo(shot.file);

  const step = useCallback((d: number) => {
    setDir(d); setZoom(false);
    onIndex((index + d + shots.length) % shots.length);
  }, [index, shots.length, onIndex]);

  // Modal behaviour: lock the page, hide it from assistive tech, restore focus on close.
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    lock(true);
    const rest = document.querySelectorAll("header, main, footer");
    rest.forEach((el) => el.setAttribute("inert", ""));
    dialog.current?.focus();
    return () => { lock(false); rest.forEach((el) => el.removeAttribute("inert")); before?.focus({ preventScroll: true }); };
  }, [lock]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key.toLowerCase() === "z") setZoom((z) => !z);
      else if (e.key === "Tab") {
        const f = Array.from(dialog.current?.querySelectorAll<HTMLElement>("button") ?? []);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1], active = document.activeElement;
        if (e.shiftKey && (active === first || active === dialog.current)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose, step]);

  const point = (e: React.PointerEvent | React.MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };
  const round = "grid size-12 place-items-center rounded-full border border-ivory/25 bg-obsidian/60 transition-colors hover:bg-ivory hover:text-obsidian";

  return (
    <motion.div ref={dialog} role="dialog" aria-modal="true" aria-label={`Photograph viewer: ${shot.caption}`} tabIndex={-1}
      className="fixed inset-0 z-[180] flex flex-col bg-obsidian outline-none"
      initial={{ clipPath: "inset(50% 0 50% 0)" }} animate={{ clipPath: "inset(0% 0 0% 0)" }}
      exit={{ clipPath: "inset(50% 0 50% 0)", opacity: 0 }} transition={{ duration: 0.6, ease: [0.77, 0, 0.18, 1] }}>
      <div className="wrap flex h-20 shrink-0 items-center justify-between">
        <p className="small" aria-live="polite">{index + 1} of {shots.length}</p>
        <div className="flex gap-2">
          <button type="button" className={round} aria-pressed={zoom} aria-label={zoom ? "Zoom out" : "Zoom in"} onClick={() => setZoom(!zoom)}>
            {zoom ? <ZoomOut size={18} strokeWidth={1.3} /> : <ZoomIn size={18} strokeWidth={1.3} />}
          </button>
          <button type="button" className={round} aria-label="Close viewer" onClick={onClose}><X size={18} strokeWidth={1.3} /></button>
        </div>
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div key={shot.file} custom={dir} className="absolute inset-0 touch-none md:inset-x-24"
            variants={{ in: (d: number) => ({ opacity: 0, x: d * 90 }), on: { opacity: 1, x: 0 }, out: (d: number) => ({ opacity: 0, x: d * -90 }) }}
            initial="in" animate="on" exit="out" transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            drag={zoom ? false : "x"} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.5}
            onDragStart={() => { dragged.current = true; }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60 || info.velocity.x < -500) step(1);
              else if (info.offset.x > 60 || info.velocity.x > 500) step(-1);
              window.setTimeout(() => { dragged.current = false; }, 50);
            }}>
            <div className="relative h-full w-full overflow-hidden" data-cursor={zoom ? "Close in" : "Zoom"}
              onClick={(e) => { if (dragged.current) return; point(e); setZoom((z) => !z); }}
              onPointerMove={(e) => zoom && point(e)}>
              <Image src={p.src} alt={shot.caption} fill sizes="100vw" quality={82} placeholder="blur" blurDataURL={p.blur} draggable={false}
                className="object-contain transition-transform duration-500" style={{ transform: zoom ? "scale(2.4)" : "scale(1)", transformOrigin: origin }} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="wrap flex h-28 shrink-0 items-center justify-between gap-4">
        <button type="button" className={round} aria-label="Previous photograph" onClick={() => step(-1)}><ChevronLeft size={20} strokeWidth={1.3} /></button>
        <p className="italic-voice text-center text-xl md:text-2xl">{shot.caption}</p>
        <button type="button" className={round} aria-label="Next photograph" onClick={() => step(1)}><ChevronRight size={20} strokeWidth={1.3} /></button>
      </div>
      {/* Warm the neighbours so stepping feels instant */}
      <div aria-hidden className="pointer-events-none absolute size-0 overflow-hidden">
        {[1, -1].map((d) => { const n = photo(shots[(index + d + shots.length) % shots.length].file); return <Image key={d} src={n.src} alt="" width={n.width} height={n.height} sizes="100vw" quality={82} loading="eager" />; })}
      </div>
    </motion.div>
  );
}
