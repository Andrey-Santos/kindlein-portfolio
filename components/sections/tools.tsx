import { AppLink } from "@/components/base/app-link";
import { DeviceFrame } from "@/components/base/device-frame";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { TrialCta } from "@/components/trial-cta";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { products, type Product } from "@/lib/products";
import { cn } from "@/lib/utils";

// Cada ferramenta é uma faixa inteira, alternando claro e escuro, com a cor da marca
// do app no brilho atrás da tela e nos detalhes.
function ToolSection({ product, index }: { product: Product; index: number }) {
  const dark = index % 2 === 1;
  const flip = index % 2 === 1;
  return (
    <section
      id={product.id}
      className={cn("relative scroll-mt-16 overflow-hidden bg-background text-foreground", dark && "dark")}
    >
      <div className="shell grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-x-14">
        {index === 0 && (
          <div id="ferramentas" className="reveal max-w-3xl scroll-mt-20 lg:col-span-12 lg:mb-8">
            <SectionEyebrow>Ferramentas</SectionEyebrow>
            <h2 className="mt-4 text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
              Três sistemas que eu uso e mantenho todos os dias.
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Já estão no ar. Você cria a conta, cadastra o seu negócio e usa. Se preferir, eu configuro junto.
            </p>
          </div>
        )}
        <div className={cn("reveal lg:col-span-5", flip ? "lg:order-2 lg:col-start-8" : "lg:col-start-1")}>
          <p
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold"
            style={{ background: `color-mix(in oklab, ${product.brand} 16%, transparent)` }}
          >
            <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: product.brand }} />
            {product.name}
          </p>
          <h3 className="mt-5 text-balance font-heading text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl">
            {product.headline}
          </h3>
          <p className="mt-3 text-muted-foreground">Para: {product.forWho.toLowerCase()}.</p>
          <ul className="mt-6 grid gap-3">
            {product.points.map((point) => (
              <li key={point} className="flex gap-3 leading-relaxed">
                <span
                  aria-hidden="true"
                  className="mt-2.5 size-1.5 shrink-0 rounded-full"
                  style={{ background: product.brand }}
                />
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-6 font-semibold">{product.price}</p>
          <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <TrialCta href={product.trialUrl} tool={product.id}>
              {product.trialLabel}
            </TrialCta>
            <WhatsAppCta variant="outline" source={`ferramenta:${product.id}`} message={product.whatsappMessage}>
              Quero contratar
            </WhatsAppCta>
          </div>
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-sm">
            <AppLink href={product.siteUrl} target="_blank" rel="noopener noreferrer" className="py-2">
              Ver o {product.name.replace("Kindlein ", "")} no ar
            </AppLink>
            {product.casePath && (
              <AppLink href={product.casePath} className="py-2">
                Ver mais telas
              </AppLink>
            )}
          </p>
        </div>
        <div className={cn("reveal relative isolate lg:col-span-7", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-6")}>
          <div
            aria-hidden="true"
            className={cn(
              "absolute inset-x-8 inset-y-10 -z-10 rounded-full blur-3xl",
              dark ? "opacity-40" : "opacity-25"
            )}
            style={{ background: product.brand }}
          />
          <DeviceFrame
            image={product.image}
            browser={product.browser}
            className="transition-transform duration-500 ease-site hover:-translate-y-1.5 motion-reduce:transition-none"
          />
        </div>
      </div>
    </section>
  );
}

export function Tools() {
  return (
    <>
      {products.map((product, i) => (
        <ToolSection key={product.id} product={product} index={i} />
      ))}
    </>
  );
}
