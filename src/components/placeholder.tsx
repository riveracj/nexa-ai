const GRADIENTS: Record<string, string> = {
  "outfit-showcase":
    "radial-gradient(90% 60% at 50% 18%, rgba(217,185,138,0.20), transparent 65%), linear-gradient(165deg, #232326 0%, #101012 100%)",
  "fashion-editorial":
    "radial-gradient(80% 55% at 30% 25%, rgba(255,255,255,0.10), transparent 60%), linear-gradient(150deg, #1b1b1f 0%, #0c0c0e 100%)",
  "product-modeling":
    "radial-gradient(85% 60% at 65% 30%, rgba(148,163,184,0.16), transparent 62%), linear-gradient(160deg, #202024 0%, #111113 100%)",
  "lifestyle-fashion":
    "radial-gradient(90% 60% at 40% 70%, rgba(180,140,100,0.18), transparent 65%), linear-gradient(155deg, #26221d 0%, #121110 100%)",
  "fashion-reel":
    "radial-gradient(90% 55% at 50% 20%, rgba(167,139,250,0.16), transparent 62%), linear-gradient(170deg, #201f2a 0%, #0f0f13 100%)",
  studio:
    "radial-gradient(80% 55% at 50% 25%, rgba(255,255,255,0.09), transparent 60%), linear-gradient(160deg, #1d1d20 0%, #101012 100%)",
  street:
    "radial-gradient(85% 60% at 60% 35%, rgba(96,165,250,0.12), transparent 62%), linear-gradient(155deg, #1c2126 0%, #0f1113 100%)",
  luxury:
    "radial-gradient(85% 55% at 45% 25%, rgba(217,185,138,0.22), transparent 60%), linear-gradient(160deg, #26211a 0%, #12100d 100%)",
  lifestyle:
    "radial-gradient(90% 60% at 40% 65%, rgba(251,191,36,0.12), transparent 62%), linear-gradient(155deg, #242019 0%, #131110 100%)",
  editorial:
    "radial-gradient(75% 50% at 35% 30%, rgba(244,114,182,0.10), transparent 58%), linear-gradient(150deg, #211a20 0%, #100e11 100%)",
  default:
    "radial-gradient(85% 60% at 50% 30%, rgba(255,255,255,0.07), transparent 60%), linear-gradient(160deg, #1b1b1e 0%, #101012 100%)",
};

export function Placeholder({
  variant = "default",
  label,
  className = "",
}: {
  variant?: string;
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ backgroundImage: GRADIENTS[variant] ?? GRADIENTS.default }}
      aria-hidden={label ? undefined : true}
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.35]" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
      {label ? (
        <span className="relative z-10 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
          {label}
        </span>
      ) : (
        <svg viewBox="0 0 64 88" className="relative z-10 h-1/2 w-auto opacity-25" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="32" cy="14" r="9" />
          <path d="M32 23v34M32 57l-12 26M32 57l12 26M14 38l18-6 18 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
}
