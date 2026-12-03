import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { TrialLink, WaLink } from "@/components/home/links";
import { contact } from "@/lib/data";
import { products } from "@/lib/products";
import config from "@/lib/site-config.json";

const { bio } = config;

export const metadata: Metadata = { title: bio.titulo, robots: { index: false, follow: false } };

const externo = { target: "_blank", rel: "noopener noreferrer" } as const;

// Cada card da bio vai direto ao destino certo (app da ferramenta ou seção da home).
const destinos: Record<string, { href: string; externo?: boolean }> = {
  booking: { href: products[0].siteUrl, externo: true },
  tickets: { href: products[1].siteUrl, externo: true },
  stock: { href: products[2].siteUrl, externo: true },
  automacoes: { href: "/#automacoes" },
};

const links = [
  ...bio.cards.map((c) => ({ titulo: c.titulo, texto: c.texto, ...destinos[c.id] })),
  { titulo: "Site e Google Meu Negócio", texto: "Para quem procura você ser encontrado e chamado no WhatsApp.", href: "/#sites" },
];

/** Página de links para a bio do Instagram. */
export default function Bio() {
  const booking = products[0];
  return (
    <div className="dark bg-background text-foreground">
      <main className="mx-auto min-h-svh w-full max-w-[430px]">
        <section className="relative isolate flex h-[88svh] max-h-[720px] min-h-[560px] items-end overflow-hidden">
          <Image
            src="/kindlein-foto.png"
            alt="Andrey Kindlein"
            fill
            priority
            sizes="430px"
            className="m-hero-img -z-20 object-cover object-top"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/70 via-40% to-transparent" />
          <a href="/" className="absolute left-5 top-5 font-heading text-xl font-semibold tracking-tight">
            Kindlein
          </a>
          <div className="w-full px-5 pb-8">
            <h1 className="m-in font-heading text-5xl font-semibold leading-none tracking-tight">Andrey Kindlein</h1>
            <p style={{ "--d": "0.2s" } as React.CSSProperties} className="m-in mt-4 text-foreground/85">
              Agenda, ingressos e estoque prontos pra usar. Você fala direto com quem desenvolve.
            </p>
            <div style={{ "--d": "0.4s" } as React.CSSProperties} className="m-in mt-6 flex flex-col gap-3">
              <WaLink source="bio" message="Oi, Andrey! Vi sua bio e quero conversar sobre meu negócio.">
                Falar no WhatsApp
              </WaLink>
              <TrialLink href={booking.trialUrl} tool="booking-bio" ghostStyle>
                {booking.trialLabel}
              </TrialLink>
            </div>
          </div>
        </section>

        <nav aria-label="Ferramentas e serviços" className="px-5">
          <ul className="divide-y divide-border border-y border-border">
            {links.map((l) => (
              <li key={l.titulo}>
                <a
                  href={l.href}
                  {...(l.externo ? externo : {})}
                  className="group flex min-h-16 items-center justify-between gap-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span>
                    <span className="block font-heading text-xl font-semibold tracking-tight group-hover:text-primary">{l.titulo}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{l.texto}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-primary" />
                  {l.externo && <span className="sr-only">(abre em nova aba)</span>}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <footer className="px-5 pb-12 pt-10 text-center">
          <p className="font-heading text-2xl font-semibold tracking-tight">{bio.fechamento.frase}</p>
          <p className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <a href={contact.instagram} {...externo} className="hover:text-primary">Instagram</a>
            <a href={contact.linkedin} {...externo} className="hover:text-primary">LinkedIn</a>
            <a href={contact.github} {...externo} className="hover:text-primary">GitHub</a>
            <a href={`mailto:${contact.email}`} className="hover:text-primary">E-mail</a>
          </p>
          <p className="mt-6 text-xs text-muted-foreground">{bio.fechamento.assinatura}</p>
        </footer>
      </main>
    </div>
  );
}
