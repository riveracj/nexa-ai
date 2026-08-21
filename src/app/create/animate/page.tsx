"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Placeholder } from "@/components/placeholder";
import { DURATIONS, MOTIONS } from "@/lib/presets";

export default function AnimationConfiguration() {
  const router = useRouter();
  const [motion, setMotion] = useState<string | null>(null);
  const [duration, setDuration] = useState<number>(8);

  return (
    <div className="mx-auto max-w-5xl px-6 py-14 md:px-10">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Animate Showcase</h1>
        <p className="mt-3 text-muted">Your selected image becomes the video reference.</p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[340px_1fr]">
        <div className="overflow-hidden rounded-3xl border border-border">
          <Placeholder variant="outfit-showcase" label="Selected image" className="aspect-[3/4]" />
        </div>

        <div>
          <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-muted">Choose Motion</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {MOTIONS.map((m) => {
              const active = motion === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMotion(m.id)}
                  className={`rounded-2xl border p-5 text-left transition-all ${
                    active
                      ? "border-accent bg-accent-soft ring-2 ring-accent/30"
                      : "border-border bg-surface hover:border-border-strong"
                  }`}
                >
                  <h3 className="text-sm font-medium">{m.name}</h3>
                  <p className="mt-1 text-xs text-muted">{m.description}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-9 grid gap-9 sm:grid-cols-2">
            <section>
              <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-muted">Duration</h2>
              <div className="mt-4 flex gap-2.5">
                {DURATIONS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDuration(d)}
                    className={`rounded-xl border px-5 py-2.5 text-sm transition-colors ${
                      duration === d
                        ? "border-accent bg-accent-soft font-medium text-accent"
                        : "border-border bg-surface-2 text-muted hover:border-border-strong hover:text-foreground"
                    }`}
                  >
                    {d}s
                  </button>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-muted">Format</h2>
              <div className="mt-4 flex">
                <span className="rounded-xl border border-accent bg-accent-soft px-5 py-2.5 text-sm font-medium text-accent">
                  9:16
                </span>
              </div>
            </section>
          </div>

          <div className="mt-12 flex items-center justify-end gap-4">
            <Link href="/create/review" className="text-xs text-muted transition-colors hover:text-foreground">
              ← Back
            </Link>
            <button
              type="button"
              disabled={!motion}
              onClick={() => router.push("/create/result")}
              className={`rounded-xl px-8 py-3 text-sm font-medium transition-opacity ${
                motion
                  ? "bg-foreground text-background hover:opacity-90"
                  : "cursor-not-allowed bg-surface-3 text-muted"
              }`}
            >
              Generate Video ✦
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
