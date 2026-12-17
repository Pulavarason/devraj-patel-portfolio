import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { categories } from "@/content/galleries";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/portfolio", "/work", "/about", "/contact", ...categories.map((c) => `/portfolio/${c.slug}`), ...projects.map((p) => `/work/${p.slug}`)]
    .map((path) => ({ url: `${site.url}${path}` }));
}
