import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { Badge } from "./Badge";
import { cn } from "@/lib/utils";

export function ProjectCard({
    project,
    className,
    imageClassName,
    priority,
}: {
    project: Project;
    className?: string;
    imageClassName?: string;
    priority?: boolean;
}) {
    return (
        <article
        className={cn(
            "group flex flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-shadow hover:shadow-2xl",
            className
        )}
        >
            <Link
            href={`/projects/${project.slug}`}
            className="relative block overflow-hidden bg-accent-soft"
            aria-label={`View ${project.title} project details`}
            >
            <div className={cn("relative aspect-4/3 w-full", imageClassName)}>
                <Image 
                src={project.image}
                alt={project.imageAlt}
                fill
                priority={priority}
                className="object-cover"
                />
            </div>
            </Link>
            
            <div className="flex flex-1 flex-col gap-4 p-6 lg:p-7">
                <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                        <Badge key={tag}>{tag}</Badge>
                    ))}
                </div>

                <div>
                    <h3 className="text-xl font-semibold tracking-tight text-ink lg:text-2xl">
                        {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
                </div>

                <Link
                href={`/projects/${project.slug}`}
                className="mt-auto inline-flex w-fit items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:text-accent"
                >
                Lihat Detail Project
                <ArrowUpRight className="h-4 w-4" />
                </Link>
            </div>
        </article>
    );
}