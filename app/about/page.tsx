import type { Metadata } from "next";
import { About } from "@/components/sections/About";

export const metadata: Metadata = { title: "About", description: "Behind the lens: Devraj Patel, photographer and visual storyteller.", alternates: { canonical: "/about" } };

export default function AboutPage() {
  return <About />;
}
