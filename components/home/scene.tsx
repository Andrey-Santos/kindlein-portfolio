import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Seção com uma cena fotográfica: no desktop a foto é o fundo e o texto fica
 * na área escura da esquerda; no celular a foto vem em cima e o texto embaixo.
 */
export function Scene({
  id,
  src,
  height = "md:min-h-[85svh]",
  position = "78% center",
  wide,
  children,
}: {
  id?: string;
  src: string;
  height?: string;
  position?: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("relative isolate flex flex-col md:items-center md:flex-row overflow-hidden", height)}>
      <div className="relative aspect-[4/3] w-full overflow-hidden md:absolute md:inset-0 md:-z-20 md:aspect-auto">
        <Image
          src={src}
          alt=""
          fill
          sizes="100vw"
          quality={80}
          className="m-scene-img object-cover"
          style={{ objectPosition: position }}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent md:hidden" />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-background/80 via-background/10 to-transparent md:block"
      />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-2 md:px-10 md:py-24">
        <div className={`m-reveal ${wide ? "max-w-3xl" : "max-w-xl"}`}>{children}</div>
      </div>
    </section>
  );
}
