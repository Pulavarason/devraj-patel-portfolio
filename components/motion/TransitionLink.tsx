"use client";
import Link from "next/link";
import type { ComponentProps } from "react";
import { useSite } from "./Providers";

export function TransitionLink({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const { go } = useSite();
  return (
    <Link
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || href.includes("#")) return;
        e.preventDefault();
        go(href);
      }}
    />
  );
}
