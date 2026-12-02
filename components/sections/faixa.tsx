// Faixa de palavras em movimento contínuo, entre a vitrine e o momento de escala.
const palavras = ["Agenda online", "Ingressos", "Estoque", "WhatsApp", "Pix e cartão", "Lembretes", "Caixa", "Portaria por QR"];

export function Faixa() {
  return (
    <div aria-hidden="true" className="dark overflow-clip border-y border-border bg-background py-6 text-foreground">
      <div className="faixa flex w-max whitespace-nowrap font-heading text-4xl font-extrabold uppercase tracking-tight sm:text-6xl">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 gap-10 pr-10">
            {palavras.map((p, i) => (
              <span
                key={`${k}-${p}`}
                className={i % 2 ? "text-primary" : "text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.7)]"}
              >
                {p} <span className="text-primary">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
