import Link from "next/link";
import { cn } from "@/lib/utils";

export function AppLink({ className, ...props }: React.ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "font-semibold text-foreground underline decoration-primary/60 underline-offset-4 transition-colors duration-200 ease-site hover:text-primary hover:decoration-primary motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  );
}
