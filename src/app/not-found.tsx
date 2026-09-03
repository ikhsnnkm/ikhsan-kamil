import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-6 py-32 text-center lg:px-8">
      <SectionEyebrow>404</SectionEyebrow>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
        This page doesn&rsquo;t exist.
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
        The page you&rsquo;re looking for may have been moved or never
        existed. Let&rsquo;s get you back on track.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button href="/" variant="primary">
          Back to Home
        </Button>
        <Button href="/projects" variant="secondary">
          View Projects
        </Button>
      </div>
      <p className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-muted">
        Or head to{" "}
        <Link href="/contact" className="text-ink underline underline-offset-4 hover:text-accent">
          the contact page
        </Link>
      </p>
    </div>
  );
}