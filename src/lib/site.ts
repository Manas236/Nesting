// Single source of truth for site-wide facts. Centralised so swapping copy or
// contact details later is a one-file change. Do not invent values here.

export const SITE = {
  name: "Nesting Tree",
  tagline: "Premium homes in Panvel & Navi Mumbai",
  description:
    "Nesting Tree is a trusted residential developer in Panvel & Navi Mumbai, founded 2016 and backed by K.D. Construction. Clear-title homes, timely possession, quality construction.",
  region: "Panvel · Navi Mumbai",
  founded: 2016,
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/customers", label: "Customers" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
] as const;

export const CONTACT = {
  address: "1313, Real Tech Park, Sector 30 A, Vashi, Navi Mumbai",
  // Office landline. tel: uses E.164-ish digits.
  phoneDisplay: "022 2781 5380",
  phoneHref: "tel:+912227815380",
  careersEmail: "hr@kdconstructions.net",
  parent: "K.D. Construction",
  // MahaRERA registration is per-project; surfaced where available.
  maharera: "MahaRERA registered (per project, where applicable)",
} as const;

/** True when `path` is the current route (exact, or a section prefix). */
export function isActive(current: string, href: string): boolean {
  if (href === "/") return current === "/";
  return current === href || current.startsWith(href + "/");
}
