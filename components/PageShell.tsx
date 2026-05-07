export default function PageShell({
  eyebrow, title, description, children, actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="px-6 lg:px-10 py-8 max-w-7xl mx-auto">
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          {eyebrow && (
            <p className="text-xs uppercase tracking-[0.18em] text-accent font-semibold mb-2">
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-3xl md:text-4xl font-bold leading-tight">{title}</h1>
          {description && <p className="text-muted mt-2 max-w-xl">{description}</p>}
        </div>
        {actions && <div className="flex gap-2">{actions}</div>}
      </header>
      {children}
    </div>
  );
}
