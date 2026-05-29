export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="text-center mb-8 px-2">
      <h2 className="text-3xl font-bold text-primary mb-3 leading-tight">{title}</h2>
      {subtitle && <p className="text-foreground/75 text-[0.95rem]">{subtitle}</p>}
    </div>
  );
}
