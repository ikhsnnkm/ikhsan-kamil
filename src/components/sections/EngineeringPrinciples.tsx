import { SectionEyebrow } from "@/components/shared/SectionEyebrow";

const principles = [
  {
    code: "01 / INTENTION",
    title: "Clean Architecture & Type Safety",
    description:
      "Kode harus dapat mendokumentasikan dirinya sendiri, bertipe ketat tanpa shortcut, dan terpisah melalui boundary layer yang jelas. Perilaku sistem tetap konsisten dan dapat direproduksi di bawah beban tinggi.",
    tags: "RUST | RSPEC | GRAPHQL | SYSTEM",
  },
  {
    code: "02 / VELOCITY",
    title: "Sub-second Feedback & Zero Latency",
    description:
      "Setiap aksi pengguna berhak mendapatkan umpan balik instan. Optimistic UI mutations, pre-fetched code bundles, dan distribusi state di edge adalah standar teknis yang tidak ditawar.",
    tags: "EDGE | NEXT.JS | WEBSOCKET | STRIPE",
  },
  {
    code: "03 / RESILIENCE",
    title: "Resilient Topology & Degradation",
    description:
      "Dependensi pihak ketiga dapat gagal dan network timeout pasti terjadi. Sistem dirancang untuk menangani kegagalan secara anggun dengan fallback rollbacks, circuit breakers, dan retry yang idempoten.",
    tags: "KAFKA | POSTGRES | REDIS | K8S",
  },
];

export function EngineeringPrinciples() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
      <div className="rounded-3xl bg-dark p-8 sm:p-10 lg:p-12 text-surface shadow-2xl border border-border/20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-surface/10">
          <div>
            <SectionEyebrow className="text-accent">01 / PRINSIP</SectionEyebrow>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-surface sm:text-4xl">
              Engineering Principles
            </h2>
          </div>
          <p className="max-w-md font-mono text-xs text-surface/70 leading-relaxed">
            Landasan utama dalam membangun sistem software yang andal, terstruktur, dan scalable.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {principles.map((item) => (
            <div
              key={item.code}
              className="flex flex-col justify-between rounded-2xl border border-surface/10 bg-surface/5 p-6 transition-all hover:border-accent/50 hover:bg-surface/10"
            >
              <div>
                <span className="font-mono text-xs font-bold text-accent tracking-wider">
                  {item.code}
                </span>
                <h3 className="mt-3 text-lg font-bold text-surface leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-surface/75">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 border-t border-surface/10 pt-4 font-mono text-[10px] uppercase tracking-wider text-surface/50">
                {item.tags}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
