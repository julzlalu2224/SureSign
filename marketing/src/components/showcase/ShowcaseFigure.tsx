/**
 * Presentation frame for a supporting showcase clip: architectural corner
 * ticks set just outside a rounded window, and a mono caption strip beneath.
 * Deliberately not a browser mockup; the clips already carry their own UI chrome.
 */
const TICK = 'pointer-events-none absolute size-3 border-text-muted/60';

export function ShowcaseFigure({
  label,
  note,
  children,
  className = '',
}: {
  label: string;
  note?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="relative">
        <span aria-hidden className={`${TICK} -left-2.5 -top-2.5 border-l border-t`} />
        <span aria-hidden className={`${TICK} -right-2.5 -top-2.5 border-r border-t`} />
        <span aria-hidden className={`${TICK} -bottom-2.5 -left-2.5 border-b border-l`} />
        <span aria-hidden className={`${TICK} -bottom-2.5 -right-2.5 border-b border-r`} />
        <div className="overflow-hidden rounded-xl border border-border bg-bg-base shadow-[var(--shadow-pop)]">{children}</div>
      </div>
      <figcaption className="mt-5 flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
        <span>{label}</span>
        {note ? <span className="text-right">{note}</span> : null}
      </figcaption>
    </figure>
  );
}
