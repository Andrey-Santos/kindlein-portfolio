import Image from "next/image";
import { AppLink } from "@/components/base/app-link";
import { DeviceFrame } from "@/components/base/device-frame";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { TrialCta } from "@/components/trial-cta";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { products, type Product } from "@/lib/products";
import { cn } from "@/lib/utils";

// Cada ferramenta abre com uma cena de tela cheia (luz da marca do app) e, logo abaixo,
// os pontos, o preço e a tela real do sistema. A ordem esquerda/direita alterna.
function ToolSection({ product, index }: { product: Product; index: number }) {
  const flip = index % 2 === 1;
  return (
    <section
      id={product.id}
      className="dark relative isolate scroll-mt-16 overflow-clip bg-background text-foreground"
    >
      {index === 0 && (
        <div id="ferramentas" className="shell reveal scroll-mt-20 pb-12 pt-16 sm:pb-16 sm:pt-24">
          <SectionEyebrow>Ferramentas</SectionEyebrow>
          <h2 className="mt-4 max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Três sistemas que eu uso e mantenho todos os dias.
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Já estão no ar. Você cria a conta, cadastra o seu negócio e usa. Se preferir, eu configuro junto.
          </p>
        </div>
      )}

      <div className="relative min-h-[380px] overflow-clip sm:min-h-[520px]">
        <Image
          src={product.scene}
          alt=""
          fill
          sizes="100vw"
          className="parallax -z-20 object-cover object-[78%_center] sm:object-right"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/70 to-background/10 sm:via-background/40 sm:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-background to-transparent"
        />
        <div className="shell reveal flex min-h-[380px] flex-col justify-end pb-12 sm:min-h-[520px] sm:justify-center sm:pb-0">
          <p
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-background/50 px-3.5 py-1.5 text-sm font-semibold backdrop-blur-sm"
          >
            <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: product.brand }} />
            {product.name}
          </p>
          <h3 className="mt-5 max-w-xl text-balance font-heading text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl">
            {product.headline}
          </h3>
          <p className="mt-4 max-w-md text-lg text-muted-foreground">Para: {product.forWho.toLowerCase()}.</p>
        </div>
      </div>

      <div className="shell grid items-center gap-10 pb-16 pt-10 sm:pb-24 lg:grid-cols-12 lg:gap-x-14">
        <div className={cn("reveal lg:col-span-5", flip ? "lg:order-2 lg:col-start-8" : "lg:col-start-1")}>
          <ul className="grid gap-3">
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
            className="absolute inset-x-8 inset-y-10 -z-10 rounded-full opacity-40 blur-3xl"
            style={{ background: product.brand }}
          />
          {product.art ? (
            <Image
              src={product.image.src}
              alt={product.image.alt}
              width={product.image.width}
              height={product.image.height}
              sizes="(min-width: 1024px) 700px, 100vw"
              className="max-sm:aspect-square max-sm:object-cover max-sm:object-[40%_50%] rounded-3xl shadow-2xl transition-transform duration-500 ease-site hover:-translate-y-1.5 motion-reduce:transition-none"
            />
          ) : (
            <DeviceFrame
              image={product.image}
              browser={product.browser}
              className="transition-transform duration-500 ease-site hover:-translate-y-1.5 motion-reduce:transition-none"
            />
          )}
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
