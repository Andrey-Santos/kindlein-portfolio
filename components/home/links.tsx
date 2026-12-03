"use client";

import { track } from "@vercel/analytics";
import { whatsappLink } from "@/lib/data";
import { cn } from "@/lib/utils";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const solid = "bg-primary text-primary-foreground hover:bg-[#ff9457]";
const ghost = "border border-foreground/30 text-foreground hover:border-primary hover:text-primary";

export function TrialLink({
  href,
  tool,
  children,
  ghostStyle,
}: {
  href: string;
  tool: string;
  children: React.ReactNode;
  ghostStyle?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("trial_click", { ferramenta: tool })}
      className={cn(base, ghostStyle ? ghost : solid)}
    >
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}

export function WaLink({
  source,
  message,
  children = "Falar no WhatsApp",
  ghostStyle,
}: {
  source: string;
  message?: string;
  children?: React.ReactNode;
  ghostStyle?: boolean;
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("whatsapp_click", { origem: source })}
      className={cn(base, ghostStyle ? ghost : solid)}
    >
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}
