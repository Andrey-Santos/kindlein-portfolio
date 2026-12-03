import Image from "next/image";
import { contact } from "@/lib/data";
import { products } from "@/lib/products";
import { Scene } from "@/components/home/scene";
import { TrialLink, WaLink } from "@/components/home/links";

const h2 = "font-heading text-4xl font-semibold leading-[1.04] tracking-tight text-balance md:text-6xl";

export function Automations() {
  return (
    <Scene id="automacoes" src="/hero/cena-whatsapp.png" position="62% center">
      <h2 className={h2}>O WhatsApp responde enquanto você atende.</h2>
      <p className="mt-5 max-w-md text-lg text-foreground/80">
        Respostas, lembretes e avisos montados do jeito do seu negócio.
      </p>
      <div className="mt-8">
        <WaLink source="automacoes" message="Olá! Quero uma automação de WhatsApp para o meu negócio.">
          Quero automatizar
        </WaLink>
      </div>
    </Scene>
  );
}

export function Sites() {
  return (
    <Scene id="sites" src="/hero/cena-sites.png" position="70% center">
      <h2 className={h2}>Quem procura você no Google tem que te achar.</h2>
      <p className="mt-5 max-w-md text-lg text-foreground/80">
        Site, Google Meu Negócio e anúncio que leva o cliente direto para o seu WhatsApp.
      </p>
      <div className="mt-8">
        <WaLink source="sites" message="Olá! Quero um site ou tráfego pago para o meu negócio.">
          Quero ser encontrado
        </WaLink>
      </div>
    </Scene>
  );
}

const facts = [
  ["Backend e full-stack", "É o que faço da vida."],
  ["Rio do Sul, SC", "Atendimento direto, sem intermediário."],
  ["Você fala comigo", "Quem escreve o código responde no WhatsApp."],
];

export function Who() {
  return (
    <section id="quem" className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -left-40 top-1/2 -z-10 size-[42rem] -translate-y-1/2 rounded-full bg-primary/15 blur-[120px]"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-12 md:gap-16 md:px-10 md:py-32">
        <div className="m-reveal md:col-span-5">
          <Image
            src="/kindlein-foto.png"
            alt="Andrey Kindlein"
            width={640}
            height={800}
            sizes="(min-width: 768px) 40vw, 90vw"
            className="h-auto w-full max-w-sm rounded-2xl md:max-w-none"
          />
        </div>
        <div className="m-reveal md:col-span-7">
          <h2 className={h2}>Quem cuida do seu sistema é quem escreveu.</h2>
          <p className="mt-5 max-w-lg text-lg text-foreground/80">
            Sou o Andrey Kindlein. Escrevo, mantenho e atendo cada ferramenta. Se der problema, você não abre chamado: fala comigo.
          </p>
          <dl className="mt-10 grid gap-6 border-t border-border pt-8 sm:grid-cols-3">
            {facts.map(([t, d]) => (
              <div key={t}>
                <dt className="font-heading text-lg font-semibold text-primary">{t}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Closing() {
  const booking = products[0];
  return (
    <Scene id="contato" src="/hero/cena-fechamento.png" height="md:min-h-[100svh]" position="75% center" wide>
      <h2 className="font-heading text-5xl font-semibold leading-[1.02] tracking-tight text-balance md:text-7xl">
        <span className="block">Cuide do seu cliente.</span>
        <span className="block text-primary">O sistema fica com a gente.</span>
      </h2>
      <p className="mt-6 max-w-md text-lg text-foreground/80">
        Conte o que o seu negócio precisa. Eu indico a ferramenta certa ou monto algo sob medida.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <WaLink source="fechamento" message="Olá! Quero conversar com a Kindlein sobre o meu negócio.">
          Chamar a Kindlein
        </WaLink>
        <TrialLink href={booking.trialUrl} tool="booking" ghostStyle>
          {booking.trialLabel}
        </TrialLink>
      </div>
    </Scene>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-10">
        <p>Kindlein · {contact.location}</p>
        <p className="flex flex-wrap gap-x-6 gap-y-2">
          <a href={`mailto:${contact.email}`} className="hover:text-primary">{contact.email}</a>
          <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-primary">Instagram</a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary">LinkedIn</a>
        </p>
      </div>
    </footer>
  );
}
