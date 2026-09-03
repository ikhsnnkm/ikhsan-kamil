import Link from "next/link";
import { Mail, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function CallToAction() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-24">
      <div className="relative overflow-hidden rounded-3xl bg-dark p-8 sm:p-12 lg:p-16 text-surface shadow-2xl border border-border/20">
        {/* Subtle accent glow in background */}
        <div
          className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl pointer-events-none"
          aria-hidden
        />

        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-accent px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
              AVAILABLE FOR NEW ENGAGEMENTS
            </span>
            <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 font-mono text-[11px] font-semibold text-surface/80">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Respon dalam 24 jam
            </span>
          </div>

          <h2 className="mt-6 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-surface sm:text-4xl lg:text-5xl">
            Punya tantangan teknis yang ingin diselesaikan? Mari berdiskusi.
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-surface/75 sm:text-lg">
            Saya bermitra dengan founder, tech lead, dan tim produk untuk merancang,
            merintis arsitektur, dan mendistribusikan produk digital berkinerja tinggi yang skala dan keandalannya terjamin.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-accent/90 hover:scale-[1.02] shadow-lg shadow-accent/25"
            >
              Mulai Kolaborasi
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 font-mono text-xs font-semibold text-surface transition-all hover:border-white/40 hover:bg-white/10"
            >
              <Mail className="h-4 w-4 text-accent" />
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
