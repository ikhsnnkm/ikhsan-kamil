import { marqueeItems } from "@/data/capabilities";

export function Marquee() {
  const loopItems = [...marqueeItems, ...marqueeItems];

  return (
    <div className="overflow-hidden border-y border-border bg-dark py-4">
      <div className="flex w-max animate-marquee items-center gap-10 motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex items-center gap-10"
            aria-hidden={copy === 1}
          >
            {loopItems.map((item, i) => (
              <span
                key={`${copy}-${item}-${i}`}
                className="flex items-center gap-10 font-mono text-xs font-medium uppercase tracking-[0.14em] text-surface/80"
              >
                {item}
                <span className="text-accent">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
