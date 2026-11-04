"use client";

import { useState } from "react";
import { track } from "@vercel/analytics";
import { ArrowDown } from "lucide-react";
import { AppLink } from "@/components/base/app-link";
import { AppToggleGroup } from "@/components/base/app-toggle-group";
import { cn } from "@/lib/utils";

type Escolha = typeof import("@/lib/site-config.json")["escolha"];

// Unico client component das secoes novas. As linhas de servico sao server
// components: o destaque delas e um atributo data-destaque trocado aqui.
export function ServiceChooser({ escolha }: { escolha: Escolha }) {
  const [selected, setSelected] = useState(escolha.opcoes[0].id);

  const choose = (id: string) => {
    setSelected(id);
    track(`${escolha.eventoOpcao}${id}`);
    const { destaca } = escolha.opcoes.find((o) => o.id === id)!;
    document.querySelectorAll<HTMLElement>("[data-servico]").forEach((row) => {
      row.toggleAttribute("data-destaque", destaca.includes(row.dataset.servico!));
    });
  };

  return (
    <div>
      <h3 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
        {escolha.subtitulo}
      </h3>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-8">
        <AppToggleGroup
          label={escolha.subtitulo}
          value={selected}
          onValueChange={choose}
          items={escolha.opcoes.map((o) => ({ value: o.id, label: o.rotulo }))}
        />
        {/* Todas as respostas empilhadas na mesma celula: a troca e um crossfade e o HTML ja nasce com a primeira. */}
        <div
          aria-live="polite"
          className="grid rounded-2xl border border-border bg-card p-6 sm:p-8 lg:sticky lg:top-24"
        >
          {escolha.opcoes.map((o) => (
            <div
              key={o.id}
              inert={o.id !== selected}
              className={cn(
                "col-start-1 row-start-1 flex flex-col items-start gap-4 transition-opacity duration-400 ease-site motion-reduce:transition-none",
                o.id === selected ? "opacity-100" : "opacity-0"
              )}
            >
              <h4 className="text-balance font-heading text-2xl font-semibold tracking-tight text-primary">
                {o.titulo}
              </h4>
              <p className="leading-relaxed text-muted-foreground">{o.texto}</p>
              <AppLink
                href={`#${o.destaca[0]}`}
                onClick={() => track(escolha.eventoDetalhe, { opcao: o.id })}
                className="inline-flex min-h-12 items-center gap-2"
              >
                {escolha.linkDetalhes}
                <ArrowDown aria-hidden="true" className="size-4" />
              </AppLink>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
