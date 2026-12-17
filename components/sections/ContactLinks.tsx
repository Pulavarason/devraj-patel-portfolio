"use client";
import { useState } from "react";
import { AtSign, Mail, MessageCircle, Phone } from "lucide-react";
import { site } from "@/content/site";
import { Magnetic } from "@/components/motion/Magnetic";

export const contactHref = {
  email: site.contact.email && `mailto:${site.contact.email}`,
  whatsapp: site.contact.whatsapp && `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`,
  instagram: site.social.instagram,
  phone: site.contact.phone && `tel:${site.contact.phone.replace(/[^+\d]/g, "")}`,
};

export function ContactButtons() {
  const [note, setNote] = useState("");
  const items = [
    { key: "email", label: "Email", Icon: Mail },
    { key: "whatsapp", label: "WhatsApp", Icon: MessageCircle },
    { key: "instagram", label: "Instagram", Icon: AtSign },
    ...(site.contact.phone ? [{ key: "phone", label: "Call", Icon: Phone }] : []),
  ] as const;
  return (
    <div>
      <ul className="flex flex-wrap gap-3">
        {items.map(({ key, label, Icon }) => {
          const href = contactHref[key as keyof typeof contactHref];
          const body = <><Icon size={17} strokeWidth={1.4} aria-hidden />{label}</>;
          return (
            <li key={key}>
              <Magnetic>
                {href ? (
                  <a className="btn" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{body}</a>
                ) : (
                  <button type="button" className="btn" onClick={() => setNote(`${label} hasn't been added yet. Set it in content/site.ts.`)}>{body}</button>
                )}
              </Magnetic>
            </li>
          );
        })}
      </ul>
      <p className="small mt-3 min-h-6" role="status">{note}</p>
    </div>
  );
}
