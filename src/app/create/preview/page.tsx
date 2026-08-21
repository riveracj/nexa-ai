"use client";

import Link from "next/link";
import { Placeholder } from "@/components/placeholder";
import { useReference } from "@/lib/reference";

const DETECTED = ["Model", "Outfit", "Clothing details", "Body position"];

export default function ReferencePreview() {
  const reference = useReference();

  return (
    <div className="mx-auto max-w-5xl px-6 py-14 md:px-10">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">Reference</h1>
        <p className="mt-3 text-muted">Confirm what the studio detected.</p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
        <div className="overflow-hidden rounded-3xl border border-border">
          {reference ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={reference} alt="Your reference" className="aspect-[3/4] w-full object-cover" />
          ) : (
            <Placeholder variant="outfit-showcase" label="Sample reference" className="aspect-[3/4]" />
          )}
        </div>

        <aside className="flex flex-col gap-8">
          <section>
            <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-muted">AI detected</h2>
            <ul className="mt-4 space-y-3">
              {DETECTED.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-accent/50 bg-accent-soft text-[10px] text-accent">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
              Reference consistency
            </h2>
            <div className="mt-4 flex items-center gap-3">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-3">
                <div className="h-full w-[92%] rounded-full bg-accent" />
              </div>
              <span className="text-sm font-medium">92%</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Excellent match expected. Your outfit details will be preserved in every generation.
            </p>
          </section>

          <Link
            href="/create/style"
            className="mt-auto inline-flex items-center justify-center rounded-xl bg-foreground px-8 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Continue →
          </Link>
        </aside>
      </div>
    </div>
  );
}
