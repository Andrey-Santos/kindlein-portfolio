import Image from "next/image";
import { products } from "@/lib/products";
import { TrialLink, WaLink } from "@/components/home/links";
import { cn } from "@/lib/utils";

export function Tools() {
  return (
    <section id="ferramentas" className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
      <h2 className="m-reveal max-w-2xl font-heading text-4xl font-semibold leading-tight tracking-tight text-balance md:text-6xl">
        Três ferramentas que já rodam no ar.
      </h2>
      <ul className="mt-8 divide-y divide-border md:mt-16">
        {products.map((p, i) => (
          <li key={p.id} className="grid items-center gap-8 py-12 md:grid-cols-12 md:gap-12 md:py-16">
            <div className={cn("m-reveal md:col-span-5", i % 2 === 1 && "md:order-2 md:col-start-8")}>
              <h3 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">{p.name}</h3>
              <p className="mt-4 text-lg text-foreground/85">{p.headline}</p>
              <ul className="mt-6 space-y-2 text-muted-foreground">
                {p.points.slice(0, 3).map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-primary" />
                    {pt}
                  </li>
                ))}
              </ul>
              <p className="mt-6 font-medium text-primary">{p.price}</p>
              <p className="mt-1 text-sm text-muted-foreground">Para {p.forWho.charAt(0).toLowerCase() + p.forWho.slice(1)}.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <TrialLink href={p.trialUrl} tool={p.id}>
                  {p.trialLabel}
                </TrialLink>
                <WaLink source={`ferramenta:${p.id}`} message={p.whatsappMessage} ghostStyle>
                  Contratar
                </WaLink>
              </div>
            </div>
            <div className={cn("m-reveal md:col-span-7", i % 2 === 1 && "md:order-1")}>
              <Image
                src={p.image.src}
                alt={p.image.alt}
                width={p.image.width}
                height={p.image.height}
                sizes="(min-width: 768px) 58vw, 100vw"
                className="h-auto w-full rounded-2xl"
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
