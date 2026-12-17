"use client";
import { motion } from "framer-motion";
const ease = [0.77, 0, 0.18, 1] as const;

/** Masked line-by-line headline reveal. */
export function Lines({ lines, as: Tag = "h2", className = "", delay = 0, indent = [] }:
  { lines: string[]; as?: "h1" | "h2" | "h3"; className?: string; delay?: number; indent?: string[] }) {
  return (
    <Tag className={className} aria-label={lines.join(" ")}>
      <motion.span aria-hidden className="block" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
        {lines.map((line, i) => (
          <span key={line} className="block overflow-hidden pb-[.08em] pt-[.04em]" style={{ paddingLeft: indent[i] }}>
            <motion.span
              data-reveal className="block whitespace-nowrap"
              variants={{ hide: { y: "110%" }, show: { y: "0%" } }}
              transition={{ duration: 1.1, ease, delay: delay + i * 0.1 }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/** Cinematic mask: the frame opens while the photograph settles. */
export function Mask({ children, className = "", from = "bottom" }:
  { children: React.ReactNode; className?: string; from?: "bottom" | "left" | "center" }) {
  const start = { bottom: "inset(100% 0% 0% 0%)", left: "inset(0% 100% 0% 0%)", center: "inset(20% 20% 20% 20%)" }[from];
  // The observer sits on an unclipped wrapper: a fully clipped element never counts as visible.
  return (
    <motion.div className={className} initial="hide" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
      <motion.div
        data-reveal className="h-full w-full"
        variants={{ hide: { clipPath: start }, show: { clipPath: "inset(0% 0% 0% 0%)" } }}
        transition={{ duration: 1.3, ease }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
