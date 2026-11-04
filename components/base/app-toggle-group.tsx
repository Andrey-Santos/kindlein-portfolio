"use client";

import { cn } from "@/lib/utils";

// Escolha unica em botoes de largura total (aria-pressed). Selecionado: borda e fundo de acento suave.
export function AppToggleGroup({
  items,
  value,
  onValueChange,
  label,
  className,
}: {
  items: { value: string; label: string }[];
  value: string;
  onValueChange: (value: string) => void;
  label: string;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cn("grid gap-3", className)}>
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          aria-pressed={item.value === value}
          onClick={() => onValueChange(item.value)}
          className="min-h-12 w-full touch-manipulation rounded-xl border border-border bg-card px-5 py-3.5 text-left text-base font-medium leading-snug transition-colors duration-200 ease-site aria-pressed:border-primary aria-pressed:bg-primary/10 aria-[pressed=false]:hover:border-muted-foreground motion-reduce:transition-none"
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
