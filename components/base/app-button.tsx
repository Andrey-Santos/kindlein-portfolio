import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Botao-pilula em forma de link (shadcn Button). Usado so nos CTAs de WhatsApp.
export function AppButton({ className, ...props }: React.ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        buttonVariants({ variant: "ghost" }),
        "h-auto min-h-12 gap-2 rounded-full border-border bg-background px-7 py-3.5 font-semibold",
        className
      )}
      {...props}
    />
  );
}
