"use client";
import { useRef, useState } from "react";
import { site } from "@/content/site";
import { validate, type Enquiry, type Errors } from "@/lib/validate";
import { Magnetic } from "@/components/motion/Magnetic";

const empty: Enquiry = { name: "", email: "", phone: "", projectType: "", message: "" };

export function ContactForm() {
  const [data, setData] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "not_configured" | "rate_limited" | "failed">("idle");
  const form = useRef<HTMLFormElement>(null);

  const set = (k: keyof Enquiry) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setData((d) => ({ ...d, [k]: e.target.value }));
    setErrors((x) => ({ ...x, [k]: undefined }));
  };
  const focusFirst = (e: Errors) => {
    const first = (Object.keys(empty) as (keyof Enquiry)[]).find((k) => e[k]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) { focusFirst(found); return; }
    setState("sending");
    try {
      const company = (form.current?.elements.namedItem("company") as HTMLInputElement)?.value;
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, company }) });
      const out = await res.json().catch(() => ({}));
      if (res.ok && out.ok) { setState("sent"); setData(empty); }
      else if (out.errors) { setErrors(out.errors); setState("idle"); focusFirst(out.errors); }
      else setState(res.status === 503 ? "not_configured" : res.status === 429 ? "rate_limited" : "failed");
    } catch { setState("failed"); }
  }

  const field = (k: keyof Enquiry, label: string, el: React.ReactElement, wide = false) => (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={`f-${k}`} className="small">{label}</label>
      {el}
      <p id={`e-${k}`} className="min-h-6 pt-1 text-sm text-[#e7b2a8]">{errors[k]}</p>
    </div>
  );
  const common = (k: keyof Enquiry) => ({
    id: `f-${k}`, name: k, value: data[k], onChange: set(k), className: "field",
    "aria-invalid": !!errors[k], "aria-describedby": `e-${k}`,
  });

  const draft = site.contact.email
    ? `mailto:${site.contact.email}?subject=${encodeURIComponent(`${data.projectType} enquiry`)}&body=${encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email} ${data.phone}`)}`
    : "";
  const messages = {
    sent: "Message sent. Thank you, you will hear back by email.",
    not_configured: "Your message was not sent: form delivery hasn't been connected yet.",
    rate_limited: "Your message was not sent. Too many attempts, please try again in ten minutes.",
    failed: "Your message was not sent. Check your connection and try again.",
  };

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-x-8 gap-y-3 sm:grid-cols-2" aria-label="Project enquiry">
      {field("name", "Name", <input {...common("name")} autoComplete="name" required />)}
      {field("email", "Email", <input {...common("email")} type="email" autoComplete="email" required />)}
      {field("phone", "Phone (optional)", <input {...common("phone")} type="tel" autoComplete="tel" />)}
      {field("projectType", "Project type", (
        <select {...common("projectType")} required>
          <option value="">Choose one</option>
          {site.projectTypes.map((t) => <option key={t}>{t}</option>)}
        </select>
      ))}
      {field("message", "Message", <textarea {...common("message")} rows={4} required />, true)}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Magnetic><button type="submit" className="btn btn-solid" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button></Magnetic>
        <p role="status" className="max-w-[42ch] text-sm text-silver">
          {state !== "idle" && state !== "sending" && messages[state]}
          {state !== "idle" && state !== "sending" && state !== "sent" && draft && <> <a className="link" href={draft}>Send it from your email app instead.</a></>}
        </p>
      </div>
    </form>
  );
}
