import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const variants = {
  primary: "border-transparent bg-primary text-primary-foreground hover:bg-primary/90",
  outline: "border-border bg-card text-foreground hover:border-primary hover:bg-card hover:text-primary",
};

// Botao-pilula em forma de link (shadcn Button). Todo CTA do site passa por aqui.
export function AppButton({
  variant = "primary",
  className,
  ...props
}: React.ComponentProps<typeof Link> & { variant?: keyof typeof variants }) {
  return (
    <Link
      className={cn(
        buttonVariants({ variant: "ghost" }),
        "h-auto min-h-12 gap-2 rounded-full px-7 py-3.5 font-semibold",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
