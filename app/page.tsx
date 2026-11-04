import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { Problem } from "@/components/sections/problem";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { Process } from "@/components/sections/process";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Problem />
        <Projects />
        <Services />
        <Process />
        <Faq />
        {/* Contato + rodape formam um slide so. */}
        <div className="flex min-h-[calc(100svh-4rem)] snap-start scroll-mt-16 flex-col">
          <Contact />
          <SiteFooter />
        </div>
      </main>
    </>
  );
}
