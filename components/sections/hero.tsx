import { ArrowRight } from "lucide-react";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { products } from "@/lib/products";

const garantias = [
  { destaque: "14 dias", texto: "grátis no Booking" },
  { destaque: "30 dias", texto: "grátis no Stock" },
  { destaque: "Sem mensalidade", texto: "no Tickets" },
  { destaque: "Sem cartão", texto: "para testar" },
];

export function Hero() {
  return (
    <section id="top" className="dark grain relative isolate overflow-clip bg-background text-foreground">
      {/* Cena de abertura: objetos reais do negócio (calendário, pulseira de ingresso, etiquetas). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/cenas/hero-objetos.webp"
        alt=""
        fetchPriority="high"
        className="absolute inset-x-0 top-0 -z-20 h-[320px] w-full object-cover object-[78%_center] sm:inset-0 sm:h-full sm:object-right kenburns"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/80 via-40% to-transparent sm:bg-gradient-to-r sm:via-background/30 sm:via-30% sm:to-transparent"
      />

      <div className="shell relative flex items-end pb-12 pt-[300px] sm:min-h-[760px] sm:items-center sm:py-24">
        <div className="max-w-xl">
          <div className="animate-fade-in">
            <SectionEyebrow>
              Sistemas prontos<span className="hidden sm:inline">para o seu negócio</span>
            </SectionEyebrow>
          </div>
          <h1 className="animate-fade-in animation-delay-1 mt-5 text-balance font-heading text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
            Agenda, ingressos <span className="text-primary">e estoque.</span>
          </h1>
          <p className="animate-fade-in animation-delay-2 mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            Três sistemas prontos pra usar, com o seu negócio organizado desde o primeiro dia. Teste de graça,
            sem cartão.
          </p>
          <div className="animate-fade-in animation-delay-3 mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <WhatsAppCta source="hero" message="Olá! Quero saber qual ferramenta Kindlein serve pro meu negócio.">
              Falar no WhatsApp
            </WhatsAppCta>
            <a
              href="#ferramentas"
              className="inline-flex min-h-12 items-center gap-2 font-semibold underline decoration-primary/60 underline-offset-4 hover:text-primary"
            >
              Ver as ferramentas
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-1 text-[13px] sm:gap-x-6 sm:text-sm">
            {products.map((p) => (
              <li key={p.id}>
                <a href={`#${p.id}`} className="inline-flex min-h-11 items-center gap-2 hover:text-primary">
                  <span aria-hidden="true" className="size-2.5 rounded-full bg-primary" />
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-border bg-background/60 backdrop-blur-sm">
        <ul className="shell grid grid-cols-2 gap-x-6 gap-y-5 py-6 lg:grid-cols-4">
          {garantias.map((g) => (
            <li key={g.destaque} className="text-sm leading-snug text-muted-foreground">
              <strong className="block font-heading text-lg text-foreground">{g.destaque}</strong>
              {g.texto}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
