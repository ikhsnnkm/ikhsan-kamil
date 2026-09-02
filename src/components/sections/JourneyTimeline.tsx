import { journey } from "@/data/journey";

export function JourneyTimeline() {
  return (
    <div className="mx-auto max-w-4xl px-6 pb-24 lg:px-8 lg:pb-32">
      <ol className="relative border-l border-border pl-8 sm:pl-10">
        {journey.map((item, index) => (
          <li key={item.title} className="relative pb-14 last:pb-0">
            <span
              className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full border-4 border-background bg-accent sm:-left-[49px]"
              aria-hidden
            />
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {item.date}
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
              {item.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
              {item.description}
            </p>
            {index === journey.length - 1 ? (
              <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/70">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Currently here
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}