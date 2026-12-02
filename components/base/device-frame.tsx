import Image from "next/image";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

// Moldura única das telas dos apps (hero e seções): bezel escuro, barra de navegador
// quando é tela real e sombra. A imagem do Booking é arte, então sem barra.
export function DeviceFrame({
  image,
  browser,
  priority = false,
  sizes = "(min-width: 1024px) 600px, 100vw",
  className,
}: {
  image: Product["image"];
  browser?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-white/10 bg-[#0d0b0a] p-1.5 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] ring-1 ring-black/10",
        className
      )}
    >
      <div className="overflow-hidden rounded-xl bg-card">
        {browser && (
          <div className="flex items-center gap-3 border-b border-border bg-secondary px-4 py-2.5" aria-hidden="true">
            <span className="flex gap-1.5">
              <i className="size-2.5 rounded-full bg-[#ff5f57]" />
              <i className="size-2.5 rounded-full bg-[#febc2e]" />
              <i className="size-2.5 rounded-full bg-[#28c840]" />
            </span>
            <span className="min-w-0 flex-1 truncate rounded-md bg-background px-3 py-1 text-xs text-muted-foreground">
              {browser}
            </span>
          </div>
        )}
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          priority={priority}
          className="h-auto w-full"
        />
      </div>
    </div>
  );
}
