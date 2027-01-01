export function SectionHeading({ id, title, children }: { id?: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 max-w-3xl md:mb-8">
      <h2 id={id} className="font-headline text-2xl font-bold text-primary md:text-3xl">{title}</h2>
      {children && <p className="mt-2 text-slate-600">{children}</p>}
    </div>
  );
}
