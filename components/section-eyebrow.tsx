export function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-primary">
      <span aria-hidden="true" className="h-0.5 w-6 rounded-full bg-primary" />
      {children}
    </p>
  );
}
