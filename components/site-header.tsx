import Link from "next/link";
import { WhatsAppCta } from "@/components/whatsapp-cta";

const navItems = [
  { href: "/#ferramentas", label: "Ferramentas" },
  { href: "/#automacoes", label: "Automações" },
  { href: "/#quem-faz", label: "Quem faz" },
  { href: "/#servicos", label: "Sites e anúncios" },
  { href: "/#duvidas", label: "Dúvidas" },
];

export function SiteHeader() {
  return (
    <header className="dark sticky top-0 z-50 border-b border-border bg-background text-foreground">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link href="/" className="py-3 font-heading text-xl font-extrabold tracking-tight">
          Kindlein<span className="text-primary">.</span>
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-8 text-sm font-medium md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="py-3 text-foreground/75 transition-colors hover:text-primary">
              {item.label}
            </Link>
          ))}
        </nav>
        <WhatsAppCta source="header" className="min-h-10 px-5 py-2">
          WhatsApp
        </WhatsAppCta>
      </div>
    </header>
  );
}
