import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = { title: "Contact", description: "Start a photography project with Devraj Patel.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return <div className="pt-8"><Contact heading="h1" /></div>;
}
