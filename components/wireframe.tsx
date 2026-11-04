import config from "@/lib/site-config.json";
import { cn } from "@/lib/utils";

// Mini janela de navegador desenhada so com divs, nas cores dos tokens.
const block = "h-1.5 rounded-[3px] bg-border";
const hero = "h-8 rounded-[5px] bg-border";
const pill = "h-2.5 w-[46%] rounded-full bg-primary";
const Block = ({ className }: { className?: string }) => <i className={cn("block", block, className)} />;

const bodies: Record<string, { className?: string; children: React.ReactNode }> = {
  landing: {
    children: (
      <>
        <i className={cn("block", hero)} />
        <Block className="w-4/5" />
        <Block className="w-3/5" />
        <i className={cn("block", pill)} />
      </>
    ),
  },
  institucional: {
    children: (
      <>
        <div className="flex gap-1">
          <Block className="flex-1 !h-[5px] !bg-primary" />
          {[0, 1, 2].map((i) => (
            <Block key={i} className="flex-1 !h-[5px]" />
          ))}
        </div>
        <i className={cn("block", hero)} />
        <div className="grid grid-cols-3 gap-1">
          {[0, 1, 2].map((i) => (
            <Block key={i} className="!h-[18px]" />
          ))}
        </div>
      </>
    ),
  },
  vendas: {
    className: "relative after:absolute after:right-1 after:top-2.5 after:h-[22px] after:w-[3px] after:rounded-full after:bg-muted-foreground",
    children: (
      <>
        <i className={cn("block", hero)} />
        <Block className="w-4/5" />
        <Block className="w-3/5" />
        <i className={cn("block", pill)} />
        <Block className="w-4/5" />
        <Block className="w-2/5" />
        <i className={cn("block", pill)} />
      </>
    ),
  },
  loja: {
    children: (
      <>
        <div className="flex items-center justify-between">
          <Block className="w-2/5" />
          <i className="block h-2.5 w-3.5 rounded-[3px] bg-primary" />
        </div>
        <div className="grid grid-cols-3 gap-[5px]">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Block key={i} className="!h-[22px]" />
          ))}
        </div>
      </>
    ),
  },
  sistema: {
    className: "grid-cols-[26%_1fr]",
    children: (
      <>
        <div className="grid content-start gap-1 rounded bg-border p-1.5">
          {[0, 1, 2, 3].map((i) => (
            <i key={i} className={cn("block h-1 rounded-[3px]", i === 0 ? "bg-primary" : "bg-muted-foreground/40")} />
          ))}
        </div>
        <div className="grid content-start gap-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <Block key={i} className={cn("!h-2", i === 0 && "!bg-muted-foreground/50")} />
          ))}
        </div>
      </>
    ),
  },
  automacoes: {
    className: "flex items-center",
    children: (
      <>
        <i className="block h-10 w-12 rounded bg-border" />
        <i className="block h-0.5 flex-1 bg-primary" />
        <i className="block h-10 w-12 rounded bg-border" />
      </>
    ),
  },
  google: {
    className: "p-0",
    children: (
      <div className="relative h-full bg-[linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] bg-[size:14px_14px]">
        <i className="absolute left-1/2 top-[18%] size-4 -translate-x-1/2 -rotate-45 rounded-[50%_50%_50%_0] bg-primary" />
        <div className="absolute inset-x-[8%] bottom-[8%] grid gap-1 rounded-[5px] border border-border bg-card p-1.5">
          <Block className="w-3/5" />
          <div className="flex gap-0.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <i key={i} className="block size-1.5 rounded-[1px] bg-primary" />
            ))}
          </div>
        </div>
      </div>
    ),
  },
  trafego: {
    children: (
      <>
        <Block className="w-2/5" />
        <div className="grid gap-1 rounded-[5px] border border-primary p-1.5">
          <span className="font-mono text-[8px] leading-none text-primary">{config.servicos.rotuloPatrocinado}</span>
          <Block className="!h-[26px]" />
          <i className={cn("block", pill)} />
        </div>
        <Block className="w-3/5" />
      </>
    ),
  },
};

export function Wireframe({ kind, className }: { kind: string; className?: string }) {
  const body = bodies[kind];
  return (
    <div
      aria-hidden="true"
      className={cn(
        "grid aspect-[4/3] w-full grid-rows-[auto_1fr] overflow-hidden rounded-[10px] border border-border bg-background",
        className
      )}
    >
      <div className="flex gap-1 border-b border-border px-2 py-1.5">
        {[0, 1, 2].map((i) => (
          <i key={i} className="block size-[5px] rounded-full bg-border" />
        ))}
      </div>
      <div className={cn("grid content-start gap-1.5 p-2.5", body.className)}>{body.children}</div>
    </div>
  );
}
