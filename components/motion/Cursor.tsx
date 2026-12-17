"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** A viewfinder ring. Elements with data-cursor="Label" expand it and show the label. */
export function Cursor() {
  const [on, setOn] = useState(false);
  const [label, setLabel] = useState("");
  const [hot, setHot] = useState(false);
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setOn(true);
    document.documentElement.classList.add("has-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      const el = e.target as Element;
      setLabel(el.closest?.("[data-cursor]")?.getAttribute("data-cursor") ?? "");
      setHot(!!el.closest?.("a,button,select,input,textarea,label"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", move, { passive: true }); // content can change under a still pointer
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerover", move); document.documentElement.classList.remove("has-cursor"); };
  }, [x, y]);

  if (!on) return null;
  const size = label ? 88 : hot ? 44 : 14;
  return (
    <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[300]" style={{ x: sx, y: sy }}>
      <motion.div
        className="grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border"
        animate={{
          width: size, height: size,
          backgroundColor: label ? "rgba(243,240,233,1)" : "rgba(243,240,233,0)",
          borderColor: "rgba(243,240,233,.9)",
        }}
        style={{ mixBlendMode: label ? "normal" : "difference" }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
      >
        <span className="text-[13px] font-medium text-obsidian">{label}</span>
      </motion.div>
    </motion.div>
  );
}
