"use client";
import { useState } from "react";
import type { Shot } from "@/content/galleries";
import { photo } from "@/lib/photo";
import { Fill } from "@/components/sections/Photo";
import { Mask } from "@/components/motion/Reveal";
import { Lightbox } from "./Lightbox";

// An editorial rhythm that repeats every eight photographs (12-column grid on desktop).
const layout = [
  "md:col-start-1 md:col-span-7",
  "md:col-start-9 md:col-span-4 md:mt-48",
  "md:col-start-2 md:col-span-4 md:mt-28",
  "md:col-start-6 md:col-span-7 md:mt-56",
  "md:col-start-1 md:col-span-12 md:mt-32",
  "md:col-start-2 md:col-span-6 md:mt-32",
  "md:col-start-7 md:col-span-5 md:-mt-24 md:z-10", // overlaps the one before
  "md:col-start-4 md:col-span-6 md:mt-32",
];

export function Gallery({ shots }: { shots: Shot[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ul className="wrap grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-12 md:gap-x-6 md:gap-y-0">
        {shots.map((s, i) => {
          const p = photo(s.file);
          const slot = i % layout.length;
          const full = slot === 4;
          const portrait = p.height > p.width;
          // Wide slots crop to a cinematic ratio so upright photographs never tower over the screen.
          const ratio = full ? "16 / 9" : slot === 0 || slot === 3 || slot === 5 ? (portrait ? "4 / 5" : `${p.width} / ${p.height}`) : `${p.width} / ${p.height}`;
          return (
            <li key={s.file} className={`relative ${layout[slot]} ${slot === 0 || slot === 3 || slot === 4 || slot === 7 || !portrait ? "col-span-2" : "col-span-1 self-start"}`}>
              <figure>
                <button type="button" className="hoverable block w-full" data-cursor="View" aria-label={`Open ${s.caption}`} onClick={() => setOpen(i)}>
                  <Mask from={slot % 3 === 1 ? "left" : "bottom"}>
                    <span className="frame block w-full" style={{ aspectRatio: ratio }}>
                      <Fill file={s.file} alt={s.caption} priority={i === 0} sizes={full ? "100vw" : "(max-width:768px) 100vw, 55vw"} />
                    </span>
                  </Mask>
                </button>
                <figcaption className={`italic-voice mt-3 text-silver ${slot === 6 ? "md:text-right" : ""}`}>{s.caption}</figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
      <Lightbox shots={shots} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
    </>
  );
}
