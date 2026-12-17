import { nav, site } from "@/content/site";
import { TransitionLink } from "@/components/motion/TransitionLink";
import { Lines } from "@/components/motion/Reveal";
import { BackToTop } from "./BackToTop";

export function Footer() {
  const socials = Object.entries(site.social);
  const contacts = [
    { label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
    { label: "Phone", value: site.contact.phone, href: `tel:${site.contact.phone.replace(/[^+\d]/g, "")}` },
  ];
  return (
    <footer className="wrap border-t border-graphite pb-8 pt-20">
      <div className="grid gap-12 md:grid-cols-12">
        <p className="italic-voice text-3xl leading-tight text-silver md:col-span-5 md:text-4xl">Photographer.<br />Visual storyteller.</p>
        <nav aria-label="Footer" className="md:col-span-2">
          <ul className="space-y-2">{nav.map((n) => <li key={n.href}><TransitionLink className="link" href={n.href}>{n.label}</TransitionLink></li>)}</ul>
        </nav>
        <ul className="space-y-2 md:col-span-2">
          {socials.map(([name, url]) => (
            <li key={name} className="capitalize">
              {url ? <a className="link" href={url} target="_blank" rel="noreferrer">{name}</a> : <span className="text-ash">{name} <span className="small normal-case">(to be added)</span></span>}
            </li>
          ))}
        </ul>
        <ul className="space-y-2 md:col-span-3">
          {contacts.map((c) => (
            <li key={c.label}>{c.value ? <a className="link break-all" href={c.href}>{c.value}</a> : <span className="text-ash">{c.label} to be added</span>}</li>
          ))}
        </ul>
      </div>
      <Lines lines={["Devraj", "Patel"]} as="h2" className="display mt-20 text-center text-[21vw] md:hidden" />
      <p aria-hidden className="display mt-24 hidden whitespace-nowrap text-center text-[11.6vw] md:block">Devraj Patel</p>
      <div className="small mt-10 flex flex-wrap items-center justify-between gap-4">
        <span>© {new Date().getFullYear()} {site.name}</span>
        {site.showPlaceholderNotice && <span>Temporary placeholder photography. Not Devraj Patel&apos;s work.</span>}
        <BackToTop />
      </div>
    </footer>
  );
}
