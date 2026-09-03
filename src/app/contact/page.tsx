import type { Metadata } from "next";
import { Mail, Code2, Briefcase } from "lucide-react";
import { siteConfig } from "@/config/site";
import { PageHeader } from "@/components/shared/PageHeader";
import { ContactForm } from "@/components/ui/ContactForm";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Hubungi saya untuk diskusi project, peluang kerja, atau kolaborasi fullstack development.",
};

const directLinks = [
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: Mail, value: siteConfig.email },
  { label: "GitHub", href: siteConfig.social.github, icon: Code2, value: "@ikhsnnkm" },
  { label: "LinkedIn", href: siteConfig.social.linkedin || "#", icon: Briefcase, value: "Ikhsan Kamil" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kontak"
        title="Mari Berdiskusi &amp; Bekerja Sama."
        description="Memiliki rencana project, posisi terbuka di tim Anda, atau ingin berkonsultasi? Kirimkan pesan di bawah ini."
      />
      <div className="mx-auto max-w-6xl px-6 pb-24 lg:px-8 lg:pb-32">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <SectionEyebrow>Kontak Langsung</SectionEyebrow>
            <ul className="mt-6 space-y-4">
              {directLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-ink"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                      <link.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                        {link.label}
                      </span>
                      <span className="block text-sm font-medium text-ink group-hover:text-accent">
                        {link.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:p-10">
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  );
}