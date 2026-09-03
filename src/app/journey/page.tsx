import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { PageHeader } from "@/components/shared/PageHeader";
import { ProjectCard } from "@/components/ui/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Real, working projects built across the stack — from database design to the interface people actually use.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Archive"
        title="Every project, in one place."
        description="Fullstack work across SaaS platforms, mobile storefronts, and developer tooling — built with production-minded architecture."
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