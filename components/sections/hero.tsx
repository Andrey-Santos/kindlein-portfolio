import { ArrowRight } from "lucide-react";
import { HeroShowcase } from "@/components/hero-showcase";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { WhatsAppCta } from "@/components/whatsapp-cta";

const garantias = [
  { destaque: "14 dias", texto: "grátis no Booking" },
  { destaque: "30 dias", texto: "grátis no Stock" },
  { destaque: "Sem mensalidade", texto: "no Tickets" },
  { destaque: "Sem cartão", texto: "para testar" },
];

export function Hero() {
  return (
    <section id="top" className="dark relative overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 size-[34rem] rounded-full bg-primary opacity-[0.12] blur-3xl"
      />
      <div className="shell relative grid gap-14 py-14 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:py-24">
        <div className="animate-fade-in lg:col-span-5">
          <SectionEyebrow>Sistemas prontos para o seu negócio</SectionEyebrow>
          <h1 className="mt-5 text-balance font-heading text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
            Agenda, ingressos e estoque, <span className="text-primary">prontos pra usar.</span>
          </h1>
          <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            Sistemas que já rodam negócios reais. Teste de graça, sem cartão, ou me chama no WhatsApp
            que eu configuro com você.
          </p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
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
        </div>
        <div className="animate-fade-in animation-delay-2 lg:col-span-7">
          <HeroShowcase />
        </div>
      </div>

      <div className="relative border-t border-border">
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
