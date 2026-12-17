"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { categories } from "@/content/galleries";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { useSite } from "@/components/motion/Providers";

export function Header() {
  const pathname = usePathname();
  const { lock } = useSite();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const last = useRef(0);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 240 && y > last.current);
      setSolid(y > 40);
      last.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    lock(true);
    const rest = document.querySelectorAll("main, footer");
    rest.forEach((el) => el.setAttribute("inert", ""));
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    window.addEventListener("keydown", key);
    return () => { lock(false); rest.forEach((el) => el.removeAttribute("inert")); window.removeEventListener("keydown", key); };
  }, [open, lock]);

  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header
        className={`wrap fixed inset-x-0 top-0 z-[110] flex h-20 items-center justify-between transition-transform duration-500 focus-within:translate-y-0 ${hidden && !open ? "-translate-y-full" : ""}`}
      >
        <div aria-hidden className={`absolute inset-0 -z-10 bg-obsidian/90 transition-opacity duration-500 ${solid && !open ? "opacity-100" : "opacity-0"}`} />
        <TransitionLink href="/" className="title text-[1.35rem]" aria-label={`${site.name}, home`}>{site.name}</TransitionLink>
        <nav aria-label="Main" className="hidden gap-10 text-sm md:flex">
          {nav.map((n) => (
            <TransitionLink key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined}
              className={`link wide ${active(n.href) ? "!bg-[length:100%_1px]" : ""}`}>
              {n.label}
            </TransitionLink>
          ))}
        </nav>
        <button ref={toggle} type="button" className="-mr-2 grid size-11 place-items-center md:hidden"
          aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}>
          {open ? <X strokeWidth={1.25} /> : <Menu strokeWidth={1.25} />}
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" className="wrap fixed inset-0 z-[105] flex flex-col justify-between overflow-y-auto bg-obsidian pb-8 pt-28 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.77, 0, 0.18, 1] }}>
            <nav aria-label="Mobile">
              {[{ href: "/", label: "Home" }, ...nav].map((n, i) => (
                <motion.div key={n.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.05 }}>
                  <TransitionLink href={n.href} onClick={() => setOpen(false)} className={`title block py-2 text-5xl ${active(n.href) ? "italic" : ""}`}>{n.label}</TransitionLink>
                </motion.div>
              ))}
            </nav>
            <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-1">
              {categories.map((c) => (
                <li key={c.slug}><TransitionLink href={`/portfolio/${c.slug}`} onClick={() => setOpen(false)} className="small block py-2">{c.title}</TransitionLink></li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
