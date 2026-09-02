import { SectionEyebrow } from "@/components/shared/SectionEyebrow";

const principles = [
  {
    label: "Foundation",
    text: "An Informatics background that shapes how I think about problems — structured, testable, and grounded in how systems actually work.",
  },
  {
    label: "Range",
    text: "Comfortable across the stack: schema design, API architecture, and the interface someone actually clicks on.",
  },
  {
    label: "Mindset",
    text: "Engineering with intention — clean architecture over quick hacks, and interfaces that feel considered rather than assembled.",
  },
];

export function StoryContent() {
  return (
    <div className="mx-auto grid max-w-6xl gap-14 px-6 pb-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8 lg:pb-32">
      <div className="space-y-6">
        <p className="text-lg leading-relaxed text-ink">
          I&rsquo;m Ikhsan Kamil, a fullstack developer with a foundation in
          Informatics. My interest in software engineering started with
          understanding how systems work underneath — and grew into building
          real, working digital products end to end.
        </p>
        <p className="text-base leading-relaxed text-muted">
          I care about the whole path a piece of data takes: how it&rsquo;s
          modeled in the database, how it&rsquo;s exposed through an API, and
          how it finally shows up on someone&rsquo;s screen. That range is
          what drew me to fullstack development in the first place — I like
          being able to reason about a product from the database up to the
          browser.
        </p>
        <p className="text-base leading-relaxed text-muted">
          In practice, that means an engineering mindset: clear architecture,
          code that&rsquo;s easy to reason about later, and interfaces built
          with the same care as the systems behind them.
        </p>
      </div>

      <div className="rounded-3xl border border-border bg-surface p-8 lg:p-10">
        <SectionEyebrow>How I Work</SectionEyebrow>
        <ul className="mt-6 space-y-6">
          {principles.map((item) => (
            <li key={item.label} className="border-t border-border pt-6 first:border-t-0 first:pt-0">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                {item.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}