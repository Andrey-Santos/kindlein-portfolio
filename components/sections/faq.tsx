import { AppAccordion } from "@/components/base/app-accordion";
import { SectionEyebrow } from "@/components/section-eyebrow";
import config from "@/lib/site-config.json";

const { faq } = config;

export function Faq() {
  return (
    <section id="duvidas" className="scroll-mt-16 snap-start">
      <div className="shell py-16">
        <div className="reveal">
          <SectionEyebrow>{faq.eyebrow}</SectionEyebrow>
          <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {faq.titulo}
          </h2>
        </div>
        <AppAccordion
          className="reveal mt-10 max-w-[780px]"
          items={faq.itens.map((f) => ({ title: f.pergunta, content: f.resposta }))}
        />
      </div>
    </section>
  );
}
