import { Header } from "@/components/home/header";
import { Hero } from "@/components/home/hero";
import { Tools } from "@/components/home/tools";
import { Automations, Sites, Who, Closing, Footer } from "@/components/home/more";

export default function Home() {
  return (
    <div className="dark bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Tools />
        <Automations />
        <Sites />
        <Who />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
