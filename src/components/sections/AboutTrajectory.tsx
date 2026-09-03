import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";

const trajectoryItems = [
  {
    num: "1",
    title: "Foundation & Academic Growth",
    badge: "2020 - 2024",
    badgeVariant: "muted",
    description:
      "Berakar pada dasar ilmu komputer, desain algoritma, normalisasi basis data relasional, dan eksperimen awal sistem terdistribusi.",
  },
  {
    num: "2",
    title: "Production Engineering & Cloudflare Edge",
    badge: "2024",
    badgeVariant: "muted",
    description:
      "Membangun aplikasi web berkinerja tinggi, transisi ke serverless, edge functions, React Server Components, dan engine sinkronisasi state real-time.",
  },
  {
    num: "3",
    title: "High-Throughput Analytics & Rust Tooling",
    badge: "FOKUS - IN PROGRESS",
    badgeVariant: "accent",
    description:
      "Fokus pada data warehousing analitik berlatensi rendah, pengujian simulasi WebAssembly, dan layanan terdistribusi global di bawah 100ms.",
  },
  {
    num: "4",
    title: "Autonomous Systems & Architectural Vision",
    badge: "MASA DEPAN",
    badgeVariant: "muted",
    description:
      "Ekspansi ke pipeline eksekusi autonomous agent, basis data vektor, dan arsitektur konsensus multi-region.",
  },
];

export function AboutTrajectory() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16 items-start">
        {/* Left Column: Who is Ikhsan */}
        <div>
          <SectionEyebrow>02 / ABOUT</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Who is Ikhsan?
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
            <p>
              Saya adalah Fullstack Software Engineer dengan latar belakang akademik Informatika.
              Selama beberapa tahun terakhir, fokus saya berpusat pada persimpangan antara desain produk yang matang dan rekayasa sistem yang terstruktur.
            </p>
            <p>
              Baik saat membangun backend analitik terdistribusi maupun merancang pengalaman pengguna yang responsif, fokus saya tetap konsisten: memberikan dampak bisnis nyata tanpa mengorbankan integritas teknis.
            </p>
          </div>

          <Link
            href="/story"
            className="mt-8 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-accent transition-colors hover:text-ink"
          >
            Jelajahi Pengalaman &amp; Skill
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Right Column: Trajectory Card */}
        <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:p-10 shadow-lg">
          <div className="flex items-center justify-between border-b border-border pb-5">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-ink">
              FOCUS &amp; TRAJECTORY
            </h3>
            <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-[10px] font-bold uppercase text-accent">
              01 IN PROGRESS / 2024-2025
            </span>
          </div>

          <div className="mt-6 divide-y divide-border">
            {trajectoryItems.map((item) => (
              <div key={item.num} className="py-5 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-accent">
                      {item.num}
                    </span>
                    <h4 className="text-sm font-bold text-ink">
                      {item.title}
                    </h4>
                  </div>
                  <span
                    className={[
                      "font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded",
                      item.badgeVariant === "accent"
                        ? "bg-accent/15 text-accent"
                        : "bg-surface-subtle text-muted",
                    ].join(" ")}
                  >
                    {item.badge}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted pl-6">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
