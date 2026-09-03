import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {getFeaturedProjects} from "@/data/projects"
import { ProjectCard } from "@/components/ui/ProjectCard"
import { SectionEyebrow } from "../shared/SectionEyebrow";

export function FeaturedProjects() {
  const projects = getFeaturedProjects();
  
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-20 lg:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <SectionEyebrow>Projek Pilihan</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Project Terpilih &amp; Siap Edit
          </h2>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:text-accent"
        >
          Lihat Semua Archive
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            priority={index < 2}
            className="h-full"
          />
        ))}
      </div>
    </section>
  );
}