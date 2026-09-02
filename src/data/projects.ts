import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "localmarket",
    title: "LocalMarket",
    category: "Fashion Marketplace",
    tags: ["Fashion", "E-commerce", "Fullstack"],
    description:
      "Marketplace fashion untuk brand lokal yang menjual pakaian dan apparel, dibangun end-to-end",
    role: "Fullstack Developer",
    technologies: [
      "HTML5",
      "Tailwind CSS",
      "JavaScript",
      "Axions",
      "Node.js",
      "Express.js",
      "PstgreSQL",
    ],
    problem:
      "Brand fashion membutuhkan storefront yang tidak hanya menarik secara visual, tetapi juga mampu mengelola katalog produk, stok, keranjang, dan proses pemesanan, secara konsisten dari sisi frontend hingga backend.",
    solution:
      "saya membangun LocalMarket sebagai marketplace fashion fullstack menggunakan HTML, Tailwind CSS, dan Vanilla Javascript pada frontend, kemudian menghubungkannya dengan REST API berbasis EXpress.js dan PostgreSQL menggunakan raw SQL. SIstem mencakup katalog produk, pencarian dan kategori, detail produk, keranjang, checkout, serta pengelolaan produk melalui admin.",
    impact:
      "LocalMarket menghasilkan alur belanja end-to-end dari eksplorasi produk hingga pembuatan pesanan. Proses checkout menggunakan database transaction untuk menjaga konsistensi stok, order, dan order items ketika transaksi berhasil maupun mengalami kegagalan.",
    image: "/assets/project/ComingSoon.svg",
    imageAlt: "Tampilan storefront LocalMarket untuk brand fashion lokal",
    liveUrl: "",
    githubUrl: "",
    featured: true,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((projects) => projects.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}