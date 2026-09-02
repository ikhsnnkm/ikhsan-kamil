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
        className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-bold tracking-tight text-ink transition-colors hover:border-4 hover:bg-accent"
        aria-label={`${siteConfig.name} - home`}
        >{siteConfig.initial}
        </Link>

        <nav
        aria-label="Primary"
        className="hidden items-center gap-9 font-mono text-[11px] font-bold"
        >

        </nav>
        <div className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-surface transition-transform hover:-translate-0.5 hover:bg-accent">
          Hire Me
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}