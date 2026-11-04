import { SectionEyebrow } from "@/components/section-eyebrow";
import config from "@/lib/site-config.json";
import { cn } from "@/lib/utils";

const { processo } = config;

export function Process() {
  return (
    <section id="processo" className="scroll-mt-16 snap-start">
      <div className="shell py-16">
        <div className="reveal">
          <SectionEyebrow>{processo.eyebrow}</SectionEyebrow>
          <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {processo.titulo}
          </h2>
        </div>
        <ol className="reveal mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {processo.passos.map((passo, i) => (
            <li
              key={passo.titulo}
              className={cn("border-t-2 pt-5", i === 0 ? "border-primary" : "border-border")}
            >
              <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-heading text-xl font-semibold tracking-tight">{passo.titulo}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{passo.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
