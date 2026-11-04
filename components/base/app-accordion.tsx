"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

// Um item aberto por vez. Altura animada por grid-template-rows (0fr -> 1fr).
export function AppAccordion({
  items,
  className,
}: {
  items: { title: string; content: string }[];
  className?: string;
}) {
  const id = useId();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className={cn("grid gap-3", className)}>
      {/* Sem JS nao ha como abrir: mostra tudo. */}
      <noscript>
        <style>{"[data-accordion-panel]{grid-template-rows:1fr!important}"}</style>
      </noscript>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.title} className="rounded-xl border border-border bg-card">
            <h3>
              <button
                type="button"
                id={`${id}-t${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-p${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group/trigger flex min-h-14 touch-manipulation transition-colors duration-200 ease-site hover:text-primary motion-reduce:transition-none w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold leading-snug"
              >
                {item.title}
                <span aria-hidden="true" className="relative size-4 shrink-0 text-primary">
                  <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-current" />
                  <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 rounded-full bg-current transition-transform duration-400 ease-site group-aria-expanded/trigger:scale-y-0 motion-reduce:transition-none" />
                </span>
              </button>
            </h3>
            <div
              id={`${id}-p${i}`}
              role="region"
              aria-labelledby={`${id}-t${i}`}
              data-accordion-panel
              inert={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows] duration-400 ease-site motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 leading-relaxed text-muted-foreground">{item.content}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
