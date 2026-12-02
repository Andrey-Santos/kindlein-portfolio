import Image from "next/image";

// Momento de escala: uma frase grande, centralizada, sobre a cena de tela cheia.
export function Escala() {
  return (
    <section
      aria-label="Resumo"
      className="dark grain relative isolate flex min-h-[70svh] items-center justify-center overflow-hidden bg-background text-foreground"
    >
      <Image src="/cenas/escala-fundo.webp" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <p className="shell reveal py-24 text-center font-heading text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
        Você cuida do cliente.
        <br />
        <span className="text-primary">O sistema cuida do resto.</span>
      </p>
    </section>
  );
}
