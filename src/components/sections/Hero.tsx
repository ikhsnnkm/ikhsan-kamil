import Image from "next/image";
import { siteConfig } from "@/config/site";
import { heroStackLabels } from "@/data/capabilities";
import { Button } from "../ui/Button";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-14 lg:px-8 lg:pt-20">
      <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <SectionEyebrow>{siteConfig.availability}</SectionEyebrow>

          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[64px]">
            <span className="block">Fullstack</span>
            <span className="block text-accent">[Developer]</span>
            <span className="block">
              building digital products with purpose.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
            Saya membangun website dan aplikasi web dari frontend hingga
            backend, dengan perhatian pada pengalaman pengguna, struktur yang
            rapi, dan bagaimana semuanya bekerja di balik layar.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="/projects" variant="primary">
              View Project
              <span aria-hidden>→</span>
            </Button>
            <Button href="/contact" variant="secondary">
              Let's Connect
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div
            className="absolute -right-4 top-6 hidden h-full w-full rounded-[28px] bg-accent/90 sm:block lg:right-[-24px] lg:top-8"
            aria-hidden
          />
          <div className="relative overflow-hidden rounded-[28px] border border-border bg-surface shadow-2xl">
            <div className="relative aspect-[5/6] w-full">
              <Image
                src="/Ikhsan_photo.svg"
                alt={`Portrait of ${siteConfig.name}`}
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 480px, 90vw"
              />
            </div>
          </div>

          {heroStackLabels.map((label, index) => (
            <span
              key={label}
              className={[
                "absolute hidden rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink shadow-md sm:block",
                index === 0
                  ? "-left-6 top-16"
                  : index === 1
                    ? "-left-10 top-1/2"
                    : "-right-2 bottom-10",
              ].join(" ")}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
