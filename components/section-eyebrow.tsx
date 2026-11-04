export function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-sm text-muted-foreground">
      <span className="text-primary">$</span> {children}
    </p>
  );
}
