import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Code2 } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";

type ProjectPageParams = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageParams): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageParams) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const caseStudy = [
    { label: "Problem", value: project.problem },
    { label: "Solution", value: project.solution },
    { label: "Impact", value: project.impact },
  ];

  return (
    <article className="mx-auto max-w-5xl px-6 pb-24 pt-14 lg:px-8 lg:pb-32 lg:pt-20">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
        Back to Projects
      </Link>

      <div className="mt-8 flex flex-wrap items-start justify-between gap-6">
        <div>
          <SectionEyebrow>{project.category}</SectionEyebrow>
          <h1 className="mt-3 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            {project.description}
          </p>
        </div>

        <div className="flex flex-col gap-2 font-mono text-xs uppercase tracking-[0.12em] text-muted">
          <span>Role</span>
          <span className="text-ink">{project.role}</span>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        {project.liveUrl ? (
          <Button href={project.liveUrl} target="_blank" rel="noreferrer" variant="primary">
            Visit Live Site
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Button>
        ) : null}
        {project.githubUrl ? (
          <Button href={project.githubUrl} target="_blank" rel="noreferrer" variant="secondary">
            <Code2 className="h-4 w-4" aria-hidden />
            View Code
          </Button>
        ) : null}
      </div>

      <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-border bg-accent-soft">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          priority
          className="object-cover"
          sizes="(min-width: 1024px) 900px, 100vw"
        />
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-10">
          {caseStudy.map((section) => (
            <div key={section.label}>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {section.label}
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink">
                {section.value}
              </p>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-3xl border border-border bg-surface p-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            Technologies
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}