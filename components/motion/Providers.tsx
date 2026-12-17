"use client";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cursor } from "./Cursor";

gsap.registerPlugin(ScrollTrigger);

type Ctx = { go: (href: string) => void; lock: (on: boolean) => void };
const SiteContext = createContext<Ctx>({ go: () => {}, lock: () => {} });
export const useSite = () => useContext(SiteContext);

const useIsoLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function Providers({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useRef<Lenis | null>(null);
  const locks = useRef(0);
  const [curtain, setCurtain] = useState<string | null>(null);

  // Smooth scrolling, driven by GSAP's clock so triggers stay in step.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.09 });
    lenis.current = l;
    if (locks.current > 0) l.stop();
    l.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); l.destroy(); lenis.current = null; };
  }, []);

  const lock = useCallback((on: boolean) => {
    locks.current = Math.max(0, locks.current + (on ? 1 : -1));
    const locked = locks.current > 0;
    document.documentElement.style.overflow = locked ? "hidden" : "";
    if (locked) lenis.current?.stop(); else lenis.current?.start();
  }, []);

  const go = useCallback((href: string) => {
    const target = new URL(href, window.location.href);
    if (target.pathname === window.location.pathname) {
      if (lenis.current) lenis.current.scrollTo(0); else window.scrollTo(0, 0);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { router.push(href); return; }
    setCurtain(target.pathname);
    window.setTimeout(() => router.push(href), 520);
    window.setTimeout(() => setCurtain(null), 4000); // never leave the curtain stuck
  }, [router]);

  // New page: start at the top, then lift the curtain.
  useIsoLayout(() => {
    lenis.current?.scrollTo(0, { immediate: true, force: true });
    const t = window.setTimeout(() => { setCurtain(null); ScrollTrigger.refresh(); }, 120);
    return () => window.clearTimeout(t);
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <SiteContext.Provider value={{ go, lock }}>
        {children}
        <AnimatePresence>
          {curtain && (
            <motion.div
              key="curtain" aria-hidden
              className="fixed inset-0 z-[150] grid place-items-center bg-obsidian"
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              exit={{ clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.5, ease: [0.77, 0, 0.18, 1] }}
            >
              <span className="italic-voice text-3xl text-silver">Devraj Patel</span>
            </motion.div>
          )}
        </AnimatePresence>
        <Cursor />
      </SiteContext.Provider>
    </MotionConfig>
  );
}
