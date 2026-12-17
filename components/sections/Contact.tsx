import { Lines } from "@/components/motion/Reveal";
import { ContactForm } from "./ContactForm";
import { ContactButtons } from "./ContactLinks";

export function Contact({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  return (
    <section id="contact" aria-label="Contact" className="wrap py-28 md:py-44">
      <Lines as={heading} lines={["Let’s create", "something timeless."]} indent={["0", "0"]} className="display text-[clamp(1.9rem,8.1vw,9.5rem)]" />
      <div className="mt-14 grid gap-14 md:mt-24 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="lede mb-8">Tell me about the people, the place or the product, and when you need the photographs.</p>
          <ContactButtons />
        </div>
        <div className="md:col-span-7"><ContactForm /></div>
      </div>
    </section>
  );
}
