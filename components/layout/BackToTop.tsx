"use client";
import { usePathname } from "next/navigation";
import { useSite } from "@/components/motion/Providers";

export function BackToTop() {
  const { go } = useSite();
  const pathname = usePathname();
  return <button type="button" className="link min-h-11" onClick={() => go(pathname)}>Back to top</button>;
}
