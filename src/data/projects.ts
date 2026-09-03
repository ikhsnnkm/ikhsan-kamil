import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "localmarket",
    title: "LocalMarket",
    category: "Fashion Marketplace",
    tags: ["Fashion", "E-Commerce", "Fullstack"],
    description:
      "Platform marketplace fashion modern untuk brand lokal, dirancang end-to-end dengan manajemen stok dan sistem transaksi berbasis database.",
    role: "Fullstack Developer",
    technologies: [
      "HTML5",
      "Tailwind CSS",
      "JavaScript",
      "Axios",
      "Node.js",
      "Express.js",
      "PostgreSQL",
    ],
    problem:
      "Brand fashion lokal memerlukan platform digital yang efisien untuk mengelola katalog produk, transaksi stok, serta checkout tanpa kendala inkonsistensi data.",
    solution:
      "Membangun platform fullstack menggunakan HTML5, Tailwind CSS, dan Vanilla JavaScript pada frontend, terintegrasi dengan REST API Express.js dan PostgreSQL. Mengimplementasikan database transaction pada alur checkout untuk menjamin integritas data stok.",
    impact:
      "Menghasilkan ekosistem e-commerce terstruktur dengan waktu respon cepat, pengalaman checkout yang aman, dan pengelolaan produk admin yang intuitif.",
    image: "/assets/project/ComingSoon.svg",
    imageAlt: "Tampilan storefront LocalMarket untuk brand fashion lokal",
    liveUrl: "",
    githubUrl: "",
    featured: true,
  },
  {
    slug: "eventhub-platform",
    title: "EventHub Platform (Siap Edit)",
    category: "Event & Ticketing SaaS",
    tags: ["SaaS", "Next.js", "TypeScript"],
    description:
      "Sistem manajemen dan pendaftaran event berbasis cloud dengan fitur manajemen peserta, e-ticket QR code, dan dasbor analitik.",
    role: "Fullstack Developer",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Prisma",
      "PostgreSQL",
    ],
    problem:
      "Penyelenggara event sering kesulitan mengelola registrasi massal dan validasi tiket masuk di lokasi secara cepat.",
    solution:
      "Mengembangkan aplikasi web Next.js dengan arsitektur serverless, integrasi QR code scanner untuk check-in, dan dasbor analitik real-time.",
    impact:
      "Meningkatkan kecepatan verifikasi pendaftaran di lokasi dan memberikan wawasan analitik penjualan tiket secara langsung.",
    image: "/assets/project/ComingSoon.svg",
    imageAlt: "Tampilan dasbor EventHub Platform",
    liveUrl: "",
    githubUrl: "",
    featured: true,
  },
  {
    slug: "devpulse-dashboard",
    title: "DevPulse Monitoring (Siap Edit)",
    category: "Developer Tooling",
    tags: ["Dashboard", "React", "REST API"],
    description:
      "Dasbor pemantauan kinerja aplikasi dan status server berlatensi rendah untuk tim pengembang software.",
    role: "Frontend Developer",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Chart.js", "REST API"],
    problem:
      "Tim teknis membutuhkan antarmuka pemantauan metrik server yang bersih dan responsif tanpa lag visual saat pembaruan data tinggi.",
    solution:
      "Merancang UI dasbor interaktif menggunakan React dan WebSockets untuk rendering metrik server dan log sistem secara real-time.",
    impact:
      "Mempermudah pemantauan performa aplikasi dengan respons visual instan dan tampilan visualisasi data yang informatif.",
    image: "/assets/project/ComingSoon.svg",
    imageAlt: "Tampilan dasbor DevPulse Monitoring",
    liveUrl: "",
    githubUrl: "",
    featured: true,
  },
  {
    slug: "nexus-api-gateway",
    title: "Nexus Service Engine (Siap Edit)",
    category: "Backend Architecture",
    tags: ["Backend", "Node.js", "Security"],
    description:
      "Arsitektur backend API & middleware yang menangani otentikasi terpusat, rate limiting, dan manajemen data terstruktur.",
    role: "Backend Developer",
    technologies: ["Node.js", "Express.js", "PostgreSQL", "Redis", "JWT", "Docker"],
    problem:
      "Skalabilitas aplikasi terhambat oleh proses otentikasi yang lambat dan manajemen query database yang tidak teroptimasi.",
    solution:
      "Membangun microservice backend dengan caching layer Redis dan strategi indexing database PostgreSQL untuk optimasi query.",
    impact:
      "Memotong waktu respon API secara signifikan dan menjaga keamanan akses aplikasi secara konsisten.",
    image: "/assets/project/ComingSoon.svg",
    imageAlt: "Tampilan diagram arsitektur Nexus Service Engine",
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