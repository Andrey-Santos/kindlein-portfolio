import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { siteUrl } from "@/lib/site";
import { contact } from "@/lib/data";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const title = "Kindlein — Agenda, ingressos e estoque prontos pra usar";
const description =
  "Kindlein Booking (agenda online), Kindlein Tickets (venda de ingressos) e Kindlein Stock (estoque e caixa), mais automações de WhatsApp, sites e tráfego pago pra pequenas empresas.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "agenda online",
    "sistema de agendamento",
    "venda de ingressos online",
    "controle de estoque",
    "automação de WhatsApp",
    "sites para pequenas empresas",
    "tráfego pago",
    "Rio do Sul",
  ],
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Kindlein",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Kindlein — Andrey Kindlein",
  description,
  url: siteUrl,
  image: `${siteUrl}/opengraph-image.jpg`,
  email: contact.email,
  telephone: "+55 47 98876-2959",
  founder: { "@type": "Person", name: "Andrey Kindlein" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rio do Sul",
    addressRegion: "SC",
    addressCountry: "BR",
  },
  areaServed: "BR",
  sameAs: [contact.linkedin, contact.github],
  knowsAbout: [
    "Agendamento online",
    "Venda de ingressos",
    "Controle de estoque",
    "Automação de WhatsApp",
    "Sites institucionais",
    "Tráfego pago",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${bricolage.variable} ${dmSans.variable} h-full scroll-pt-16 scroll-smooth antialiased motion-reduce:scroll-auto`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden bg-background text-foreground">
        {children}
        <script
          type="application/ld+json"
          // Dados estruturados pro Google: profissional local em Rio do Sul.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Analytics />
      </body>
    </html>
  );
}
