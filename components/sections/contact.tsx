import { SectionEyebrow } from "@/components/section-eyebrow";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import config from "@/lib/site-config.json";

export function Contact() {
  return (
    <section id="contato" className="grain relative scroll-mt-16 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/2 size-[32rem] -translate-y-1/2 rounded-full bg-primary opacity-[0.15] blur-3xl"
      />
      <div className="shell reveal flex flex-col items-start gap-10 py-20 md:flex-row md:items-center md:justify-between sm:py-28">
        <div>
          <SectionEyebrow>Contato</SectionEyebrow>
          <h2 className="mt-4 text-balance font-heading text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-7xl">
            Qual ferramenta combina com o seu negócio?
          </h2>
          <p className="mt-8 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            {config.contato.apoio}
          </p>
        </div>
        <WhatsAppCta featured source="contato" className="shrink-0 px-10 py-6 text-base">
          Falar no WhatsApp
        </WhatsAppCta>
      </div>
    </section>
  );
}
