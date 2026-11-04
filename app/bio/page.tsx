import type { Metadata } from "next";
import Image from "next/image";
import { GithubIcon } from "@/components/icons/github-icon";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { LinkedinIcon } from "@/components/icons/linkedin-icon";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { contact, whatsappHref } from "@/lib/data";
import config from "@/lib/site-config.json";

const { bio } = config;

export const metadata: Metadata = { title: bio.titulo, robots: { index: false, follow: false } };

const href: Record<string, string> = {
  whatsapp: whatsappHref,
  escolha: "/sites#escolha",
};
const externo = { target: "_blank", rel: "noopener noreferrer" } as const;
const classeIcone =
  "flex size-14 items-center justify-center rounded-full border border-white/15 bg-white/[.07] text-foreground backdrop-blur-md transition-colors hover:border-primary/60 hover:text-primary";

const icones = [
  { href: whatsappHref, label: "WhatsApp", Icone: WhatsAppIcon },
  { href: contact.instagram, label: "Instagram", Icone: InstagramIcon },
  { href: contact.linkedin, label: "LinkedIn", Icone: LinkedinIcon },
  { href: contact.github, label: "GitHub", Icone: GithubIcon },
];

/** Pagina de links para a bio do Instagram. */
export default function Bio() {
  return (
    <main className="mx-auto min-h-svh w-full max-w-[430px] bg-background">
      <section className="relative h-[82svh] max-h-[680px] min-h-[520px]">
        <Image
          src="/kindlein-foto.png"
          alt="Andrey Kindlein"
          fill
          priority
          sizes="430px"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 via-35% to-transparent" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-10 text-center">
          <h1 translate="no" className="font-heading text-3xl font-bold tracking-tight">
            <span className="text-primary">~/</span>
            {bio.nome}
          </h1>
          <p className="mx-auto mt-3 max-w-[22rem] text-pretty text-sm leading-relaxed text-muted-foreground">
            {bio.subtitulo}
          </p>
        </div>
      </section>

      <div className="flex items-center justify-center gap-4 pt-1">
        {icones.map(({ href: url, label, Icone }) => (
          <a key={label} href={url} {...externo} aria-label={label} className={classeIcone}>
            <Icone className="size-6" aria-hidden="true" />
          </a>
        ))}
      </div>

      <nav aria-label="Links" className="flex flex-col gap-4 px-5 pb-10 pt-4">
        {bio.cards.map((c, i) => (
          <a
            key={c.id}
            href={href[c.id]}
            {...(href[c.id].startsWith("http") ? externo : {})}
            className={`group flex min-h-40 items-center gap-4 rounded-3xl border border-white/15 bg-gradient-to-br from-white/[.09] to-white/[.03] p-3 backdrop-blur-md transition-colors hover:border-primary/50 ${i % 2 ? "flex-row-reverse" : ""}`}
          >
            <span className="flex min-w-0 flex-1 flex-col items-start gap-2 px-2">
              <span className="font-heading text-xl font-semibold">{c.titulo}</span>
              <span className="text-pretty text-sm leading-snug text-muted-foreground">{c.texto}</span>
              <span className="mt-1 inline-flex min-h-12 items-center rounded-full bg-primary/15 px-5 text-xs font-semibold uppercase tracking-wider text-primary transition-colors group-hover:bg-primary/25">
                {c.botao}
              </span>
            </span>
            <span className="relative aspect-square w-[40%] shrink-0 overflow-hidden rounded-2xl">
              <Image
                src={c.foto}
                alt={c.alt}
                fill
                sizes="180px"
                style={{ objectPosition: c.posicao }}
                className="object-cover"
              />
            </span>
          </a>
        ))}
      </nav>

      <div className="flex flex-col items-center px-6 pb-12 text-center">
        <p className="font-heading text-2xl font-semibold leading-snug">{bio.fechamento.frase}</p>
        <WhatsAppCta featured source="bio" className="mt-6 w-full max-w-xs justify-center" />
        <p className="mt-6 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {bio.fechamento.assinatura}
        </p>
      </div>
    </main>
  );
}
