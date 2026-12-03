import { WaLink } from "@/components/home/links";

const links = [
  { href: "#ferramentas", label: "Ferramentas" },
  { href: "#automacoes", label: "Automações" },
  { href: "#sites", label: "Sites" },
  { href: "#quem", label: "Quem faz" },
];

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-10">
        <a href="#topo" className="font-heading text-xl font-semibold tracking-tight">
          Kindlein
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-8 text-sm text-foreground/80 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-primary">
              {l.label}
            </a>
          ))}
        </nav>
        <WaLink source="header" ghostStyle>
          WhatsApp
        </WaLink>
      </div>
    </header>
  );
}
