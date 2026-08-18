import type { Capability } from "@/types";

export const capabilities: Capability[] = [
  {
    index: "01",
    title: "Frontend Development",
    description:
      "Membangun antarmuka web yang responsif, rapi, dan nyaman digunakan. Saya memperhatikan bagaimana sebuah interface bekerja di berbagai ukuran layar, bukan hanya bagaimana tampilannya.",
    tags: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    index: "02",
    title: "Backend & API",
    description:
      "Membangun backend dan REST API untuk menghubungkan interface dengan logika aplikasi dan data. Saya terbiasa memisahkan tanggung jawab agar alur aplikasi tetap mudah dipahami dan dikembangkan.",
    tags: ["Node.js", "Express.js", "REST API", "Next.js"],
  },
  {
    index: "03",
    title: "Database & Data",
    description:
      "Memahami bagaimana data dirancang, disimpan, dan digunakan oleh aplikasi. Saya mulai dari struktur database dan query, lalu belajar bagaimana menjaga data tetap konsisten ketika aplikasi berkembang.",
    tags: ["PostgreSQL", "MySQL", "MongoDB", "Prisma"],
  },
];

export const heroStackLabels = [
    "JAVASCRIPT",
    "REACT",
    "NODE.JS",
] as const;

export const marqueeItems = [
    "FULLSTACK DEVELOPMENT",
    "FRONTEND",
    "BACKEND",
    "REST API",
    "DATABASE",
    "BUILDING FOR THE WEB",
] as const;