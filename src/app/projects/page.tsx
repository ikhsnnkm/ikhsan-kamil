import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { PageHeader } from "@/components/shared/PageHeader";
import { ProjectCard } from "@/components/ui/ProjectCard";

export const metadata: Metadata = {
  title: "Arsip Project",
  description:
    "Koleksi project nyata yang dibangun lintas stack — mulai dari perancangan database hingga antarmuka pengguna.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Arsip Project"
        title="Seluruh Karya &amp; Project Terpilih."
        description="Pengembangan aplikasi fullstack mencakup platform SaaS, marketplace, dan alat bantu pengembang software."
      />
      <div className="mx-auto max-w-6xl px-6 pb-24 lg:px-8 lg:pb-32">
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} priority={index < 2} />
          ))}
        </div>
      </div>
    </>
  );
}