import { SectionEyebrow } from "@/components/section-eyebrow";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { AppLink } from "@/components/base/app-link";
import { ServiceChooser } from "@/components/service-chooser";
import Image from "next/image";
import config from "@/lib/site-config.json";
import { cn } from "@/lib/utils";

const { servicos, escolha } = config;
const mostrarPrecos = servicos.mostrarPrecos;

type Item = {
  id: string;
  nome: string;
  campos: { rotulo: string; texto: string; link?: { trecho: string; href: string } }[];
  preco: { rotulo: string; valor: string; nota?: string };
};

function ServiceRow({ item, destacado }: { item: Item; destacado: boolean }) {
  const { preco } = item;
  return (
    <article
      id={item.id}
      data-servico={item.id}
      data-destaque={destacado ? "" : undefined}
      className={cn(
        "reveal grid scroll-mt-24 gap-5 rounded-2xl border border-border bg-card/80 p-5 backdrop-blur transition-colors duration-400 ease-site data-destaque:border-primary sm:p-6 md:gap-x-7 motion-reduce:transition-none",
        mostrarPrecos ? "lg:grid-cols-[minmax(0,1fr)_190px]" : "lg:grid-cols-1"
      )}
    >
      <div>
        <h3 className="font-heading text-2xl font-semibold tracking-tight">{item.nome}</h3>
        <dl className="mt-3 grid gap-3">
          {item.campos.map((campo) => {
            const [antes, depois] = campo.link ? campo.texto.split(campo.link.trecho) : [campo.texto, ""];
            return (
              <div
                key={campo.rotulo}
                className={cn("sm:grid sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:gap-3", campo.rotulo !== "É" && campo.rotulo !== "Serve pra" && "max-sm:hidden")}
              >
                <dt className="text-xs uppercase leading-7 tracking-wider text-muted-foreground">
                  {campo.rotulo}
                </dt>
                <dd className="leading-relaxed">
                  {antes}
                  {campo.link && <AppLink href={campo.link.href} className="-my-3.5 inline-block py-3.5">{campo.link.trecho}</AppLink>}
                  {depois}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
      {mostrarPrecos && (
        <div className="flex flex-col gap-0.5 border-t border-dashed border-border pt-4 lg:col-span-1 lg:items-end lg:border-t-0 lg:pt-0 lg:text-right">
          <small className="text-xs text-muted-foreground">{preco.rotulo}</small>
          <strong className="font-heading text-2xl font-bold tabular-nums">{preco.valor}</strong>
          {preco.nota && <span className="text-sm text-muted-foreground">{preco.nota}</span>}
        </div>
      )}
    </article>
  );
}

export function Services() {
  // Antes do JS: a primeira opcao do seletor ja vem aplicada no HTML.
  const destacados = escolha.opcoes[0].destaca;

  return (
    <section id="servicos" className="dark grain relative isolate scroll-mt-16 overflow-clip bg-background text-foreground">
      <Image src="/cenas/contato-fundo.webp" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-30 " />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-background/70" />
      <div className="shell py-16">
        <div className="reveal">
          <SectionEyebrow>Sites, landing pages e tráfego pago</SectionEyebrow>
          <h2 className="mt-4 max-w-4xl text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.5rem]">
            O site é a porta de entrada.{" "}
            <em className="not-italic text-primary">O resto entra conforme você cresce.</em>
          </h2>
        </div>

        <div id="escolha" className="reveal mt-12 scroll-mt-20">
          <ServiceChooser escolha={escolha} />
        </div>

        <p className="reveal mt-16 max-w-prose text-pretty leading-relaxed text-muted-foreground">
          {servicos.intro}
          {mostrarPrecos && ` ${servicos.introPrecos}`}
        </p>

        {servicos.grupos.map((grupo) => (
          <div key={grupo.titulo} className="mt-10">
            <p className="reveal text-xs uppercase tracking-widest text-muted-foreground">
              {grupo.titulo}
            </p>
            <div className="mt-4 grid gap-4">
              {grupo.itens.map((item) => (
                <ServiceRow key={item.id} item={item} destacado={destacados.includes(item.id)} />
              ))}
            </div>
          </div>
        ))}

        <div className="reveal mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <p className="text-foreground/80">Não achou o que precisa? Me conta.</p>
          <WhatsAppCta variant="outline" source="servicos" />
        </div>
      </div>
    </section>
  );
}
