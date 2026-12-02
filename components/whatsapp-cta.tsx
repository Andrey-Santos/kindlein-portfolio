"use client";

import { track } from "@vercel/analytics";
import { AppButton } from "@/components/base/app-button";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";
import { whatsappLink } from "@/lib/data";
import { cn } from "@/lib/utils";

export function WhatsAppCta({
  children = "Falar no WhatsApp",
  featured = false,
  variant,
  message,
  source,
  className,
}: {
  children?: React.ReactNode;
  /** Brilho + feixe animado: so no CTA final (Contato) e no da pagina de projeto. */
  featured?: boolean;
  variant?: React.ComponentProps<typeof AppButton>["variant"];
  /** Mensagem pronta especifica; sem ela usa a padrao do portfolio. */
  message?: string;
  /** De onde veio o clique, pras metricas (ex.: "hero", "ferramenta:booking"). */
  source: string;
  className?: string;
}) {
  return (
    <AppButton
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      variant={variant}
      onClick={() => track("whatsapp_click", { origem: source })}
      className={cn(
        "text-sm",
        featured && "cta-beam shadow-[0_0_40px_-8px_var(--primary)]",
        className
      )}
    >
      <WhatsAppIcon className="size-4" />
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
    </AppButton>
  );
}
