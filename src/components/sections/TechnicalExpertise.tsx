import { capabilities } from "@/data/capabilities";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";
import { CapabilitiesAccordion } from "@/components/sections/CapabilitiesAccordion";

export function TechnicalExpertise() {
  return (
    <section
      id="services"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 lg:px-8 lg:py-28"
    >
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionEyebrow>Kemampuan</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Keahlian &amp; Technical Expertise
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            Menghubungkan antarmuka desain yang modern dengan arsitektur backend yang kompleks.
            Saya menghadirkan solusi digital menyeluruh yang responsif, terstruktur, dan siap pakai.
          </p>

          <div className="mt-8 overflow-hidden rounded-2xl bg-dark shadow-[0_25px_50px_-25px_rgba(23,17,13,0.6)]">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#f5675e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#f4bf4f]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#62c554]" />
            </div>
            <pre className="overflow-x-auto px-5 py-5 font-mono text-[13px] leading-relaxed">
              <code>
                <span className="text-surface/60">const</span>{" "}
                <span className="text-surface">developer</span>{" "}
                <span className="text-surface/60">=</span>{" "}
                <span className="text-surface/60">{"{"}</span>
                {"\n"}
                {"  "}
                <span className="text-accent">name</span>
                <span className="text-surface/60">:</span>{" "}
                <span className="text-[#ffd9b3]">&apos;Ikhsan Kamil&apos;</span>
                <span className="text-surface/60">,</span>
                {"\n"}
                {"  "}
                <span className="text-accent">role</span>
                <span className="text-surface/60">:</span>{" "}
                <span className="text-[#ffd9b3]">&apos;Fullstack&apos;</span>
                <span className="text-surface/60">,</span>
                {"\n"}
                {"  "}
                <span className="text-accent">focus</span>
                <span className="text-surface/60">:</span>{" "}
                <span className="text-surface/60">[</span>
                <span className="text-[#ffd9b3]">&apos;Architecture&apos;</span>
                <span className="text-surface/60">, </span>
                <span className="text-[#ffd9b3]">&apos;UX&apos;</span>
                <span className="text-surface/60">],</span>
                {"\n"}
                {"  "}
                <span className="text-accent">status</span>
                <span className="text-surface/60">:</span>{" "}
                <span className="text-[#7fd992]">active</span>
                {"\n"}
                <span className="text-surface/60">{"};"}</span>
              </code>
            </pre>
          </div>
        </div>

        <div>
          <CapabilitiesAccordion items={capabilities} />
        </div>
      </div>
    </section>
  );
}