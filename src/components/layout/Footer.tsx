import Link from "next/link";
import { footerNavLinks, siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-10 text-center lg:flex-row lg:justify-between lg:text-left lg:px-8">
        <Link
          href="/"
          className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-bold tracking-tight text-ink"
        >
          {siteConfig.initial}
        </Link>
        <nav
        aria-label="Footer"
        className="flex flex-warp items-center justify-center gap-x-7 gap-y-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink/70"
        >
          {footerNavLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              className="transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/50">Built with intentionality</p>
      </div>
    </footer>
  );
}
