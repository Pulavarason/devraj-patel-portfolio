import { site } from "@/content/site";

export type Enquiry = { name: string; email: string; phone: string; projectType: string; message: string };
export type Errors = Partial<Record<keyof Enquiry, string>>;

/** Shared by the browser and the server so both enforce the same rules. */
export function validate(d: Enquiry): Errors {
  const e: Errors = {};
  if (d.name.trim().length < 2) e.name = "Enter your name.";
  else if (d.name.length > 100) e.name = "Keep your name under 100 characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim()) || d.email.length > 200) e.email = "Enter an email address like name@example.com.";
  if (d.phone.trim() && !/^\+?[\d\s()-]{7,20}$/.test(d.phone.trim())) e.phone = "Use 7 to 20 digits, or leave this empty.";
  if (!site.projectTypes.includes(d.projectType)) e.projectType = "Choose a project type.";
  if (d.message.trim().length < 20) e.message = "Tell me a little more, at least 20 characters.";
  else if (d.message.length > 4000) e.message = "Keep your message under 4000 characters.";
  return e;
}
