"use client";

import { track } from "@vercel/analytics";
import { AppButton } from "@/components/base/app-button";

// Botao "testar gratis" que leva ao cadastro do proprio app (metrica por ferramenta).
export function TrialCta({ href, tool, children }: { href: string; tool: string; children: React.ReactNode }) {
  return (
    <AppButton
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("trial_click", { ferramenta: tool })}
      className="text-sm"
    >
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
    </AppButton>
  );
}
