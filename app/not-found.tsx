import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AppButton } from "@/components/base/app-button";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="shell flex flex-1 flex-col justify-center py-24">
        <p className="font-heading text-7xl font-extrabold leading-none tracking-tight text-primary sm:text-8xl">404</p>
        <h1 className="mt-6 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          Essa página não existe.
        </h1>
        <p className="mt-4 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
          Ela pode ter mudado de lugar. As ferramentas continuam no início do site.
        </p>
        <AppButton href="/" className="mt-10 self-start text-sm">
          <ArrowLeft className="size-4" />
          Voltar pro início
        </AppButton>
      </main>
      <SiteFooter />
    </>
  );
}
