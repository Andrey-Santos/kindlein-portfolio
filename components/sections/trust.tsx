import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { AppLink } from "@/components/base/app-link";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { WhatsAppCta } from "@/components/whatsapp-cta";

// Só o que dá pra conferir no ar: cada linha leva ao site real.
const emUso = [
  {
    app: "Kindlein Stock",
    texto: "Roda o estoque e o caixa da Goetten Store, loja de produtos para lash designers.",
    links: [{ label: "Goetten Store", href: "https://goetten-store.kindlein.business/" }],
  },
  {
    app: "Kindlein Tickets",
    texto: "Vende ingressos de eventos reais em Rio do Sul.",
    links: [{ label: "Ver os eventos", href: "https://tickets.kindlein.business/" }],
  },
];

export function Trust() {
  return (
    <section id="quem-faz" className="dark grain relative isolate scroll-mt-16 overflow-clip bg-background text-foreground">
      <Image src="/cenas/contato-fundo.webp" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-40 -scale-x-100" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-background/70" />
      <div className="shell grid gap-12 py-16 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-x-14">
        <div className="reveal lg:col-span-4">
          <div className="relative aspect-[4/5] overflow-clip rounded-3xl border border-border bg-card shadow-xl">
            <Image
              src="/kindlein-foto.png"
              alt="Andrey Kindlein, desenvolvedor dos sistemas Kindlein"
              fill
              sizes="(min-width: 1024px) 380px, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>

        <div className="reveal lg:col-span-7 lg:col-start-6">
          <SectionEyebrow>Quem desenvolve</SectionEyebrow>
          <h2 className="mt-4 text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
            Quem programa é quem atende.
          </h2>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Sou o Andrey, de Rio do Sul, SC. Comecei no back-end, com PHP, Delphi, SQL e APIs, e hoje
            desenvolvo sistemas modernos com React e Next.js. Os três sistemas acima são meus e eu uso
            no dia a dia. Se algo der problema, você fala comigo, sem intermediário.
          </p>

          <h3 className="mt-10 font-heading text-xl font-bold">Em uso de verdade</h3>
          <ul className="mt-4 grid gap-4">
            {emUso.map((item) => (
              <li key={item.app} className="rounded-2xl border border-border bg-card p-5">
                <strong className="font-heading text-lg">{item.app}</strong>
                <p className="mt-1 leading-relaxed text-muted-foreground">{item.texto}</p>
                <p className="mt-2 flex flex-wrap gap-x-5 text-sm">
                  {item.links.map((l) => (
                    <AppLink
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 py-2"
                    >
                      {l.label}
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      <span className="sr-only"> (abre em nova aba)</span>
                    </AppLink>
                  ))}
                </p>
              </li>
            ))}
          </ul>

          <WhatsAppCta
            className="mt-8"
            source="confianca"
            message="Olá! Vi o site e quero conversar antes de escolher uma ferramenta."
          >
            Conversar antes de decidir
          </WhatsAppCta>
        </div>
      </div>
    </section>
  );
}
