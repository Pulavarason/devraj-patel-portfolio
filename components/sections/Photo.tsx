import Image from "next/image";
import { photo } from "@/lib/photo";

/** Fills its (positioned, sized) parent with a responsive, lazy, optimised photograph. */
export function Fill({ file, alt, sizes, priority, position, className = "" }:
  { file: string; alt: string; sizes: string; priority?: boolean; position?: string; className?: string }) {
  const p = photo(file);
  return (
    <Image
      src={p.src} alt={alt} fill sizes={sizes} quality={82}
      preload={priority} loading={priority ? "eager" : "lazy"}
      placeholder="blur" blurDataURL={p.blur}
      className={`object-cover ${className}`} style={{ objectPosition: position }}
    />
  );
}
