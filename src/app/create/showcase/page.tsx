"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Placeholder } from "@/components/placeholder";
import { PRESETS } from "@/lib/presets";

export default function ShowcaseSelection() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 md:px-10">
      <header className="max-w-xl">
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Choose your showcase
        </h1>
        <p className="mt-3 text-muted">What do you want to create?</p>
      </header>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PRESETS.map((preset) => {
          const active = selected === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => setSelected(preset.id)}
              onDoubleClick={() => router.push(`/create/upload?preset=${preset.id}`)}
              className={`group overflow-hidden rounded-2xl border text-left transition-all ${
                active
                  ? "border-accent ring-2 ring-accent/30"
                  : "border-border hover:border-border-strong"
              }`}
            >
              <Placeholder variant={preset.id} className="aspect-[4/3]" />
              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-medium">{preset.name}</h2>
                  <span className="rounded-full border border-border bg-surface-2 px-2 py-0.5 text-[10px] whitespace-nowrap text-muted">
                    Best for {preset.bestFor}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-muted">{preset.description}</p>
                <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-accent/80">
                  {preset.output}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-12 flex items-center justify-end gap-4">
        <Link href="/" className="text-xs text-muted transition-colors hover:text-foreground">
          Cancel
        </Link>
        <button
          type="button"
          disabled={!selected}
          onClick={() => selected && router.push(`/create/upload?preset=${selected}`)}
          className={`rounded-xl px-8 py-3 text-sm font-medium transition-opacity ${
            selected
              ? "bg-foreground text-background hover:opacity-90"
              : "cursor-not-allowed bg-surface-3 text-muted"
          }`}
        >
          Continue →
        </button>
      </div>
    </div>
  );
}
