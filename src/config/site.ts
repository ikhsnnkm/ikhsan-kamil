export const siteConfig = {
  name: "Ikhsan Kamil",
  initial: "IK",
  role: "Fullstack Developer",
  title: "Ikhsan Kamil - Fullstack Developer",
  description: "Saya adalah Fullstack Developer yang berfokus pada membangun solusi digital yang relevan, terstruktur, dan memberikan hasil nyata.",
  url: "https://ikhsankamil.dev",
  availability: "Terbuka untuk peluang baru",
  email: "ikhsankamil0594@gmail.com",
  location: "Bandung, Indonesia",
  cvurl: "/assets/Muhammad Ikhsan Kamil - CV.pdf",
  social: {
    github: "https://github.com/ikhsnnkm",
    linkedin: "",
  },
} as const;

export type NavLink = {
    label: string;
    href: string;
}

export const navLinks: NavLink[] = [
  { label: "Project", href: "/projects" },
  { label: "Service", href: "/#services" },
  { label: "About", href: "/story" },
  { label: "Contact", href: "/contact" },
];

export const footerNavLinks: NavLink[] = [
  { label: "Github", href: siteConfig.social.github },
  { label: "LinkedIn", href: siteConfig.social.linkedin || "#" },
  { label: "Read CV", href: siteConfig.cvurl },
  { label: "Email", href: `mailto:${siteConfig.email}` },
];