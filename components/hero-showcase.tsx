"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { DeviceFrame } from "@/components/base/device-frame";
import { products } from "@/lib/products";
import { cn } from "@/lib/utils";

// Carrossel de telas dos apps. Todas empilhadas na mesma célula: a troca é um
// crossfade e a primeira já vem no HTML. Troca sozinho, para ao passar o mouse
// ou focar, e não troca com reduced-motion.
export function HeroShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (paused || touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % products.length), 5000);
    return () => clearInterval(timer);
  }, [paused, touched]);

  const current = products[active];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative isolate"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-6 top-8 -z-10 h-3/4 rounded-full opacity-45 blur-3xl transition-colors duration-700"
        style={{ background: current.brand }}
      />
      <div className="grid">
        {products.map((p, i) => (
          <div
            key={p.id}
            inert={i !== active}
            className={cn(
              "col-start-1 row-start-1 self-center transition-all duration-700 ease-site motion-reduce:transition-none",
              i === active ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            )}
          >
            <DeviceFrame image={p.heroImage ?? p.image} browser={p.heroImage ? undefined : p.browser} priority={i === 0} sizes="(min-width: 1024px) 620px, 100vw" />
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2" role="group" aria-label="Escolher ferramenta">
          {products.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setActive(i);
                setTouched(true);
              }}
              aria-pressed={i === active}
              aria-label={p.name}
              className="flex min-h-11 min-w-12 items-center justify-center px-1"
            >
              <span
                className={cn(
                  "block h-2 rounded-full transition-all duration-300",
                  i === active ? "w-10" : "w-4 opacity-40 hover:opacity-70"
                )}
                style={{ background: p.brand }}
              />
            </button>
          ))}
        </div>
        <a
          href={`#${current.id}`}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-primary"
        >
          {current.name}
          <ArrowRight aria-hidden="true" className="size-4" />
        </a>
      </div>
    </div>
  );
}
