export function Topbar() {
  return (
    <header className="sticky top-0 z-30 hidden h-16 items-center justify-end gap-3 border-b border-border bg-background/70 px-8 backdrop-blur md:flex">
      <span className="rounded-full border border-border bg-surface-2 px-3.5 py-1.5 text-xs text-muted">
        <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
        128 credits
      </span>
      <button
        aria-label="User menu"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-2 text-xs font-semibold transition-colors hover:border-border-strong"
      >
        A
      </button>
    </header>
  );
}
