"use client";
import Link from "next/link";
import { navLinks, siteConfig } from "@/config/site"
import { MobileMenu } from "@/components/layout/MobileMenu"

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 lg:px-8">
        <Link 
          href="/"
          className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-bold tracking-tight text-ink transition-colors hover:border-accent hover:bg-accent hover:text-white"
          aria-label={`${siteConfig.name} - home`}
        >
          {siteConfig.initial}
        </Link>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 font-mono text-[11px] font-bold uppercase tracking-[0.14em]"
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-ink/80 transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-surface transition-all hover:-translate-y-0.5 hover:bg-accent"
          >
            Hire Me
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}