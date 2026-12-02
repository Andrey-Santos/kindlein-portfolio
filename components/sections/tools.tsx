import Image from "next/image";
import { AppLink } from "@/components/base/app-link";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { TrialCta } from "@/components/trial-cta";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { products, type Product } from "@/lib/products";
import { cn } from "@/lib/utils";

// Cada ferramenta é uma faixa: foto de cena de um lado, cartão claro com o texto do outro.
// A ordem alterna entre as faixas.
function ToolRow({ product, index }: { product: Product; index: number }) {
  const flip = index % 2 === 1;
  return (
    <article
      id={product.id}
      className="grid scroll-mt-16 overflow-clip lg:grid-cols-2"
    >
      <div className={cn("relative aspect-square overflow-clip sm:aspect-[16/10] lg:aspect-auto lg:min-h-[620px]", flip && "lg:order-2")}>
        <Image
          src={product.card}
          alt={product.image.alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="parallax object-cover object-center"
        />
      </div>

      <div className="light flex items-center bg-[#efe7da] px-6 py-12 text-foreground sm:px-12 lg:px-16 lg:py-16 xl:px-24"><div className="reveal max-w-xl">
        <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-primary" />
          {product.name}
        </p>
        <h3 className="mt-4 text-balance font-heading text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
          {product.headline}
        </h3>
        <p className="mt-3 text-base text-muted-foreground">Para {product.forWho.toLowerCase()}.</p>

        <ul className="mt-6 grid gap-2.5">
          {product.points.map((point) => (
            <li key={point} className="flex gap-3 leading-relaxed">
              <span
                aria-hidden="true"
                className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary"
              />
              {point}
            </li>
          ))}
        </ul>

        <p className="mt-6 font-semibold">{product.price}</p>
        <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <TrialCta href={product.trialUrl} tool={product.id}>
            {product.trialLabel}
          </TrialCta>
          <WhatsAppCta variant="outline" source={`ferramenta:${product.id}`} message={product.whatsappMessage}>
            Quero contratar
          </WhatsAppCta>
        </div>
        <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
          <AppLink href={product.siteUrl} target="_blank" rel="noopener noreferrer" className="py-2">
            Ver o {product.name.replace("Kindlein ", "")} no ar
          </AppLink>
          {product.casePath && (
            <AppLink href={product.casePath} className="py-2">
              Ver mais telas
            </AppLink>
          )}
        </p>
      </div></div>
    </article>
  );
}

export function Tools() {
  return (
    <section id="ferramentas" className="dark grain relative isolate scroll-mt-16 overflow-clip bg-background text-foreground">
      <div className="shell pb-12 pt-16 sm:pb-16 sm:pt-24">
        <div className="reveal">
          <SectionEyebrow>Ferramentas</SectionEyebrow>
          <h2 className="mt-4 max-w-3xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Três sistemas que eu uso e mantenho todos os dias.
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Já estão no ar. Você cria a conta, cadastra o seu negócio e usa. Se preferir, eu configuro junto.
          </p>
        </div>
      </div>
      {products.map((product, i) => (
        <ToolRow key={product.id} product={product} index={i} />
      ))}
    </section>
  );
}
