"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { TrialCta } from "@/components/trial-cta";
import { products } from "@/lib/products";
import { cn } from "@/lib/utils";

// Vitrine fixa (só desktop): a tela fica parada e, conforme a pessoa rola,
// cena, luz e arte trocam de ferramenta. No celular, as seções seguintes contam cada uma.
export function Palco() {
  const outer = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const el = outer.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      setProgress(Math.min(1, Math.max(0, -r.top / total)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const n = products.length;
  const active = Math.min(n - 1, Math.floor(progress * n));
  const local = progress * n - active; // 0..1 dentro da ferramenta ativa

  return (
    <div ref={outer} className="relative hidden h-[330svh] lg:block">
      <div className="dark grain sticky! top-0 isolate flex h-svh items-center overflow-clip bg-background text-foreground">
        {products.map((p, i) => (
          <Image
            key={p.id}
            src={p.scene}
            alt=""
            fill
            sizes="100vw"
            className={cn(
              "-z-20 object-cover object-right transition-opacity duration-700 ease-site",
              i === active ? "opacity-100" : "opacity-0"
            )}
            style={{ transform: `scale(${1 + (i === active ? local * 0.06 : 0)})` }}
          />
        ))}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/80 to-background/20" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-background to-transparent" />

        <div className="shell grid w-full grid-cols-12 items-center gap-x-10">
          <div className="col-span-5">
            <SectionEyebrow>Ferramentas</SectionEyebrow>
            <h2 className="mt-4 text-balance font-heading text-5xl font-extrabold leading-[1.03] tracking-tight xl:text-6xl">
              Três sistemas que eu uso e mantenho todos os dias.
            </h2>

            <ol className="mt-10 grid gap-5">
              {products.map((p, i) => (
                <li key={p.id} className={cn("transition-opacity duration-500", i === active ? "opacity-100" : "opacity-40")}>
                  <div className="flex items-center gap-3">
                    <span className="size-2.5 rounded-full" style={{ background: p.brand }} />
                    <span className="font-heading text-2xl font-bold">{p.name}</span>
                  </div>
                  <div className="mt-2 h-px w-full bg-border">
                    <div
                      className="h-px origin-left"
                      style={{
                        background: p.brand,
                        transform: `scaleX(${i < active ? 1 : i === active ? local : 0})`,
                      }}
                    />
                  </div>
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows] duration-500 ease-site",
                      i === active ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-3 text-lg leading-relaxed text-muted-foreground">{p.headline}</p>
                      <div className="mt-4 flex flex-wrap items-center gap-4 pb-1">
                        <TrialCta href={p.trialUrl} tool={p.id}>
                          {p.trialLabel}
                        </TrialCta>
                        <a
                          href={`#${p.id}`}
                          tabIndex={i === active ? 0 : -1}
                          className="inline-flex min-h-12 items-center text-sm font-semibold underline-offset-4 hover:underline"
                        >
                          Ver detalhes
                        </a>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative col-span-7 col-start-6" style={{ perspective: "1400px" }}>
            {products.map((p, i) => (
              <div
                key={p.id}
                aria-hidden={i !== active}
                className={cn(
                  "transition-[opacity,transform] duration-700 ease-site",
                  i === 0 ? "relative" : "absolute inset-0",
                  i === active ? "opacity-100" : "opacity-0"
                )}
                style={{
                  transform:
                    i === active
                      ? `translateY(${(0.5 - local) * 24}px) rotateY(${(local - 0.5) * -6}deg)`
                      : `translateY(${i < active ? -40 : 40}px) scale(0.94)`,
                }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-10 inset-y-12 -z-10 rounded-full opacity-50 blur-3xl"
                  style={{ background: p.brand }}
                />
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  width={p.image.width}
                  height={p.image.height}
                  sizes="700px"
                  className="rounded-3xl shadow-2xl"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
