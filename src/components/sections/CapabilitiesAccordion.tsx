"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Capability } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export function CapabilitiesAccordion({ items }: { items: Capability[] }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-border border-t border-border">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `capability-panel-${item.index}`;
        const buttonId = `capability-trigger-${item.index}`;

        return (
          <div key={item.index}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 py-6 text-left"
              >
                <span className="flex items-center gap-4">
                  <span className="font-mono text-xs text-muted">
                    {item.index}
                  </span>
                  <span className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
                    {item.title}
                  </span>
                </span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-ink transition-transform duration-300",
                    isOpen && "rotate-180 text-accent"
                  )}
                  aria-hidden
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                "grid overflow-hidden transition-all duration-300 ease-out",
                isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="min-h-0">
                <p className="max-w-xl text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}