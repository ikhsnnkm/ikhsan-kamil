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
//   cvurl: "/",
//   social: {
//     github: "",
//     linkedin: "",
//   },
} as const;

export type NavLink = {
    label: string;
    href: string;
}

export const navLinks: NavLink[] = [
    {label: "Project", href:""},
    {label: "Service", href:""},
    {label: "About", href:""},
    {label: "Contact", href:""},
];

export const footerNavLinks: NavLink [] = [
    {label: "Github", href:""},
    {label: "LinkedIn", href:""},
    {label: "Read Cv", href:""},
    {label: "Email", href:""},
];