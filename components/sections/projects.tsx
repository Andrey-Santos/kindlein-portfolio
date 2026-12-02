import { ProjectCarousel } from "@/components/project-carousel";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { projects } from "@/lib/data";

// Sites e lojas entregues: prova do serviço de site. Os apps próprios têm seção à parte.
const entregues = projects.filter((p) => !p.own);

export function Projects() {
  return (
    <section id="projetos" className="dark scroll-mt-16 bg-background text-foreground">
      <div className="py-16 sm:py-24">
        <div className="reveal shell">
          <SectionEyebrow>Sites que já entregamos</SectionEyebrow>
          <h2 className="mt-4 text-balance font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Projetos entregues
          </h2>
        </div>
        <ProjectCarousel projects={entregues} />
        <div className="reveal shell mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <p className="text-foreground/80">Precisa de algo parecido?</p>
          <WhatsAppCta source="projetos" />
        </div>
      </div>
    </section>
  );
}
