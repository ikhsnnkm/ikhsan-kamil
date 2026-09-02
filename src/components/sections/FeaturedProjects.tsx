import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {getFeaturedProjects} from "@/data/projects"
import { ProjectCard } from "@/components/ui/ProjectCard"
import { SectionEyebrow } from "../shared/SectionEyebrow";

export function FeaturedProjects() {
    const projects = getFeaturedProjects();
    
    return(
        <section className="max-w-6xl mx-auto px-6 py-20 lg:py-28">
            <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                    <SectionEyebrow>Featured Projects</SectionEyebrow>
                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Featured Projects</h2>
                </div>
                <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:text-accent"
                >
                    View Archive
                <ArrowUpRight />
                </Link>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-5">
                {projects.map((project, index) => (
                    <ProjectCard
                    key={project.slug}
                    project={project}
                    priority={index === 0}
                    className={index === 0 ? "lg:col-span-3" : "lg:col-span-2"}
                    imageClassName={index === 0 ? "lg:aspect-[4/3]" : "lg:aspect-[3/4]"}
                    />
                ))}
            </div>
        </section>
    );
}