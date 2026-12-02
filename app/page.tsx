import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { CursorGlow } from "@/components/motion/cursor-glow";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Palco } from "@/components/sections/palco";
import { Faixa } from "@/components/sections/faixa";
import { Tools } from "@/components/sections/tools";
import { Escala } from "@/components/sections/escala";
import { Trust } from "@/components/sections/trust";
import { Automations } from "@/components/sections/automations";
import { Problem } from "@/components/sections/problem";
import { Services } from "@/components/sections/services";
import { Projects } from "@/components/sections/projects";
import { Process } from "@/components/sections/process";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <CursorGlow />
      <div aria-hidden="true" className="progresso fixed inset-x-0 top-0 z-[60] h-0.5 bg-primary" />
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <div id="ferramentas" className="scroll-mt-16">
          <Palco />
          <Tools />
        </div>
        <Faixa />
        <Escala />
        <Trust />
        <Automations />
        {/* Sites, landing pages e tráfego pago: serviço complementar, depois das ferramentas. */}
        <Problem />
        <Services />
        <Projects />
        <Process />
        <Faq />
        <div className="dark bg-background text-foreground">
          <Contact />
          <SiteFooter />
        </div>
      </main>
    </>
  );
}
