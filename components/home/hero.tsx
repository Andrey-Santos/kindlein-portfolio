import { getImageProps } from "next/image";
import { products } from "@/lib/products";
import { TrialLink, WaLink } from "@/components/home/links";

export function Hero() {
  const common = { alt: "", fill: true, sizes: "100vw", quality: 80 };
  const { props: desktop } = getImageProps({ ...common, src: "/hero/cena-b-balcao.png" });
  const { props: mobile } = getImageProps({ ...common, src: "/hero/cena-b-mobile.png" });
  const booking = products[0];

  return (
    <section id="topo" className="relative isolate flex min-h-svh items-start md:items-center overflow-hidden">
      <picture>
        <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes="100vw" />
        <source srcSet={mobile.srcSet} sizes="100vw" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          {...mobile}
          alt=""
          fetchPriority="high"
          className="m-hero-img absolute inset-0 -z-20 size-full object-cover object-bottom md:object-right"
        />
      </picture>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background/80 via-background/20 to-transparent md:bg-gradient-to-r md:from-background/70 md:via-transparent md:to-transparent"
      />
      <div className="mx-auto w-full max-w-7xl px-5 pb-14 pt-28 md:px-10 md:pb-0 md:pt-0">
        <div className="max-w-xl md:max-w-[34rem]">
          <h1 className="m-in font-heading text-[2.6rem] font-semibold leading-[1.02] tracking-tight text-balance md:text-7xl [text-shadow:0_2px_24px_rgb(0_0_0/0.45)]">
            A agenda cheia e o estoque em dia.
          </h1>
          <p style={{ "--d": "0.25s" } as React.CSSProperties} className="m-in mt-5 max-w-md text-base text-foreground/80 md:text-lg">
            Ferramentas prontas para salão, barbearia, estúdio, loja e evento. Quem atende você é quem escreve o código.
          </p>
          <div style={{ "--d": "0.45s" } as React.CSSProperties} className="m-in mt-8 flex flex-wrap gap-3">
            <TrialLink href={booking.trialUrl} tool="booking">
              {booking.trialLabel}
            </TrialLink>
            <WaLink source="hero" ghostStyle />
          </div>
        </div>
      </div>
    </section>
  );
}
