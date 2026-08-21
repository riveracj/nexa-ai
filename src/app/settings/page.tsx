export default function Settings() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-14 md:px-10">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Settings</h1>
      </header>

      <div className="mt-10 space-y-6">
        <section className="rounded-3xl border border-border bg-surface p-7">
          <h2 className="text-sm font-medium">Profile</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block text-xs text-muted">
              Studio name
              <input
                defaultValue="Alex Studio"
                className="mt-2 w-full rounded-xl border border-border bg-surface-2 px-4 py-2.5 text-sm text-foreground outline-none focus:border-accent/60"
              />
            </label>
            <label className="block text-xs text-muted">
              Email
              <input
                defaultValue="alex@studio.co"
                type="email"
                className="mt-2 w-full rounded-xl border border-border bg-surface-2 px-4 py-2.5 text-sm text-foreground outline-none focus:border-accent/60"
              />
            </label>
          </div>
        </section>

        <section className="rounded-3xl border border-border bg-surface p-7">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-medium">Plan &amp; Credits</h2>
              <p className="mt-1 text-xs text-muted">Pro plan · renews Sep 21</p>
            </div>
            <span className="rounded-full border border-accent/40 bg-accent-soft px-3 py-1 text-xs text-accent">
              128 credits left
            </span>
          </div>
          <button className="mt-5 rounded-xl border border-border-strong px-5 py-2 text-xs font-medium transition-colors hover:bg-surface-3">
            Manage subscription
          </button>
        </section>

        <section className="rounded-3xl border border-border bg-surface p-7">
          <h2 className="text-sm font-medium">Preferences</h2>
          <ul className="mt-5 space-y-4">
            {[
              { label: "Email me when generation completes", on: true },
              { label: "Auto-save projects to history", on: true },
              { label: "Weekly style recommendations", on: false },
            ].map((pref) => (
              <li key={pref.label} className="flex items-center justify-between">
                <span className="text-sm">{pref.label}</span>
                <span
                  className={`relative h-6 w-10 rounded-full transition-colors ${
                    pref.on ? "bg-accent" : "bg-surface-3"
                  }`}
                  aria-hidden
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-background transition-all ${
                      pref.on ? "left-[18px]" : "left-0.5"
                    }`}
                  />
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
