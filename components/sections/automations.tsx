import Image from "next/image";
import { Bell, CalendarClock, Link2, MessageCircle } from "lucide-react";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { WhatsAppCta } from "@/components/whatsapp-cta";

const itens = [
  { Icone: MessageCircle, titulo: "Responde na hora", texto: "A cliente pergunta o horário no WhatsApp e recebe resposta e confirmação sem você parar o atendimento." },
  { Icone: Bell, titulo: "Lembretes e confirmações", texto: "O cliente recebe o aviso no WhatsApp e confirma ou remarca pelo link." },
  { Icone: CalendarClock, titulo: "Vaga que abriu vai pro próximo", texto: "Alguém cancelou? A fila de espera é avisada e a agenda se preenche sozinha." },
  { Icone: Link2, titulo: "Sistemas que se falam", texto: "A venda da loja virtual baixa o estoque e entra no caixa, sem ninguém digitar." },
];

// A cliente escreve e o WhatsApp responde sozinho, enquanto o profissional atende.
function Conversa() {
  return (
    <figure
      className="mx-auto w-full max-w-sm rounded-3xl border border-border bg-card p-4 shadow-2xl"
      aria-label="Exemplo de conversa: a cliente pergunta por um horário e o WhatsApp responde e confirma sozinho"
    >
      <div className="mb-4 flex items-center gap-3 border-b border-border pb-3">
        <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">K</span>
        <div className="leading-tight">
          <p className="text-sm font-semibold">WhatsApp do seu negócio</p>
          <p className="text-xs text-muted-foreground">Atendimento automático, ligado 24 horas</p>
        </div>
      </div>
      <div className="flex flex-col gap-2.5 text-sm leading-snug">
        <p className="text-xs text-muted-foreground">Cliente escreve</p>
        <p style={{ "--i": 0 } as React.CSSProperties} className="bubble max-w-[80%] rounded-2xl rounded-bl-sm bg-background px-4 py-2.5">
          Oi! Tem horário amanhã de tarde?
        </p>
        <p className="ml-auto text-xs text-muted-foreground">Responde sozinho</p>
        <p style={{ "--i": 1 } as React.CSSProperties} className="bubble ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-primary-foreground">
          <strong className="block">Tenho 15h ou 17h.</strong>
          Qual você prefere?
        </p>
        <p style={{ "--i": 2 } as React.CSSProperties} className="bubble max-w-[60%] rounded-2xl rounded-bl-sm bg-background px-4 py-2.5">15h, por favor.</p>
        <p style={{ "--i": 3 } as React.CSSProperties} className="bubble ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-primary-foreground">
          Confirmado para amanhã às 15h. Eu te lembro antes.
        </p>
      </div>
      <figcaption className="mt-4 text-center text-xs text-muted-foreground">
        Quem responde é o sistema, enquanto você atende outro cliente. Exemplo ilustrativo.
      </figcaption>
    </figure>
  );
}

export function Automations() {
  return (
    <section id="automacoes" className="dark grain relative isolate scroll-mt-16 overflow-clip bg-background text-foreground">
      <Image src="/cenas/automacoes-cena.webp" alt="" fill sizes="100vw" className="-z-20 object-cover object-[center_70%] opacity-50" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/85 to-background/40" />
      <div className="shell grid gap-12 py-16 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-x-12">
        <div className="reveal lg:col-span-7">
          <SectionEyebrow>Automações de WhatsApp</SectionEyebrow>
          <h2 className="mt-4 text-balance font-heading text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
            Seu WhatsApp trabalhando enquanto você atende.
          </h2>
          <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Já usamos nas ferramentas acima. Se o seu negócio repete a mesma tarefa todo dia, eu monto
            a automação sob medida, sob orçamento.
          </p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {itens.map(({ Icone, titulo, texto }) => (
              <li key={titulo} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-card text-primary">
                  <Icone aria-hidden="true" className="size-5" />
                </span>
                <span>
                  <strong className="block font-heading text-lg">{titulo}</strong>
                  <span className="text-sm leading-relaxed text-muted-foreground">{texto}</span>
                </span>
              </li>
            ))}
          </ul>
          <WhatsAppCta
            className="mt-10"
            source="automacoes"
            message="Olá! Quero uma automação de WhatsApp pro meu negócio."
          >
            Quero automatizar o meu
          </WhatsAppCta>
        </div>
        <div className="reveal lg:col-span-5">
          <Conversa />
        </div>
      </div>
    </section>
  );
}
