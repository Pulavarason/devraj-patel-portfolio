import { Intro } from "@/components/home/Intro";
import { Hero } from "@/components/home/Hero";
import { Exhibition } from "@/components/home/Exhibition";
import { Noticing } from "@/components/home/Noticing";
import { Works } from "@/components/sections/Works";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Intro />
      <Hero />
      <Exhibition />
      <Noticing />
      <Works />
      <About teaser />
      <Contact />
    </>
  );
}
