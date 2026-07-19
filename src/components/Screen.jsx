export default function Screen({ title, subtitle, actions, children }) {
  return (
    <div className="min-h-screen pb-24 relative">
      <div className="fixed inset-0 geometric-veil pointer-events-none" aria-hidden="true" />
      <header className="sticky top-0 z-10 bg-ink/95 backdrop-blur px-5 pt-6 pb-5 relative">
        <div className="max-w-md mx-auto">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="w-[3px] h-[3px] rounded-full bg-gold/70" aria-hidden="true" />
                <span className="w-[3px] h-[3px] rounded-full bg-gold/70" aria-hidden="true" />
                <h1 className="font-display font-bold text-2xl leading-none tracking-tight truncate">{title}</h1>
              </div>
              {subtitle && <p className="text-muted text-sm mt-1.5">{subtitle}</p>}
            </div>
            {actions && <div className="shrink-0 pt-0.5">{actions}</div>}
          </div>
        </div>
        <div className="arcade-edge absolute left-0 right-0 bottom-0 h-3.5 opacity-70" aria-hidden="true" />
      </header>
      <main className="max-w-md mx-auto px-5 pt-4 relative">{children}</main>
    </div>
  );
}
