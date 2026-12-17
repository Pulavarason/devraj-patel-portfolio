import type { Metadata } from "next";
import { Works } from "@/components/sections/Works";

export const metadata: Metadata = { title: "Selected works", description: "Featured photography projects by Devraj Patel.", alternates: { canonical: "/work" } };

export default function Work() {
  return <Works heading="h1" />;
}
