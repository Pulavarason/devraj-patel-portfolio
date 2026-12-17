// EDIT ME: identity, contact details and social links.
// Anything left as "" is treated as "not added yet" and the site says so
// instead of linking somewhere fake.

export const site = {
  name: "Devraj Patel",
  role: "Photographer & Visual Storyteller",
  description:
    "Obsidian, the art of seeing. The personal photography portfolio of Devraj Patel.",
  // Your live address, used for SEO and social sharing previews.
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  contact: {
    email: "", // e.g. "studio@yourdomain.com"
    phone: "", // e.g. "+91 98765 43210"
    whatsapp: "", // digits only with country code, e.g. "919876543210"
  },

  social: {
    instagram: "", // full URL, e.g. "https://instagram.com/yourhandle"
    behance: "",
    linkedin: "",
  },

  projectTypes: ["Portrait", "Fashion", "Wedding", "Commercial", "Travel or editorial", "Something else"],

  // Set to false once real photographs are in place.
  showPlaceholderNotice: true,
};

export const nav = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/work", label: "Selected works" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
