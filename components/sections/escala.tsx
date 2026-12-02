import Image from "next/image";

// Momento de escala: uma frase grande, centralizada, sobre a cena de tela cheia.
export function Escala() {
  return (
    <section
      aria-label="Resumo"
      className="dark grain relative isolate flex min-h-[70svh] items-center justify-center overflow-clip bg-background text-foreground"
    >
      <Image src="/cenas/escala-fundo.webp" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <p className="shell py-24 text-center font-heading text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
        <span className="rise-line block" style={{ "--i": 0 } as React.CSSProperties}>
          Você cuida do cliente.
        </span>
        <span className="rise-line block text-primary" style={{ "--i": 1 } as React.CSSProperties}>
          O sistema cuida do resto.
        </span>
      </p>
    </section>
  );
}
