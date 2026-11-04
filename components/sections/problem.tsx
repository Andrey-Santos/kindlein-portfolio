import { AppLink } from "@/components/base/app-link";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import config from "@/lib/site-config.json";

const { problema } = config;

// Faixa sobre o fundo de fumaca, logo depois do Hero. Altura so pelo conteudo.
export function Problem() {
  return (
    <section id="problema" className="scroll-mt-16 snap-start">
      <div className="shell grid gap-8 py-16 lg:grid-cols-12 lg:gap-x-8">
        <div className="reveal lg:col-span-5">
          <SectionEyebrow>{problema.eyebrow}</SectionEyebrow>
          <h2 className="mt-4 text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
            {problema.titulo}
          </h2>
        </div>
        <div className="reveal space-y-6 lg:col-span-6 lg:col-start-7">
          {problema.paragrafos.map((p) => {
            const [antes, depois] = p.texto.split(p.destaque);
            return (
              <p key={p.destaque} className="text-pretty text-lg leading-relaxed text-muted-foreground">
                {antes}
                <strong className="font-semibold text-primary">{p.destaque}</strong>
                {depois}
              </p>
            );
          })}
          <div className="flex flex-col items-start gap-x-6 gap-y-2 pt-2 sm:flex-row sm:items-center">
            <WhatsAppCta source="problema" />
            <AppLink href="#escolha" className="inline-flex min-h-12 items-center">
              {problema.cta}
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
