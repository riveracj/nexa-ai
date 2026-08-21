"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Placeholder } from "@/components/placeholder";
import { STYLES } from "@/lib/presets";

export default function StyleSelection() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 md:px-10">
      <header className="max-w-xl">
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Choose your visual style
        </h1>
        <p className="mt-3 text-muted">The showcase defines what you create. The style defines how it looks.</p>
      </header>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STYLES.map((style) => {
          const active = selected === style.id;
          return (
            <button
              key={style.id}
              type="button"
              onClick={() => setSelected(style.id)}
              className={`overflow-hidden rounded-2xl border text-left transition-all ${
                active
                  ? "border-accent ring-2 ring-accent/30"
                  : "border-border hover:border-border-strong"
              }`}
            >
              <Placeholder variant={style.id} className="aspect-[16/10]" />
              <div className="flex items-center justify-between p-5">
                <div>
                  <h2 className="text-base font-medium">{style.name}</h2>
                  <p className="mt-0.5 text-sm text-muted">{style.description}</p>
                </div>
                <span className="rounded-full border border-border bg-surface-2 px-2 py-0.5 text-[10px] whitespace-nowrap text-muted">
                  {style.mood}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-12 flex items-center justify-end gap-4">
        <Link href="/create/preview" className="text-xs text-muted transition-colors hover:text-foreground">
          ← Back
        </Link>
        <button
          type="button"
          disabled={!selected}
          onClick={() => router.push("/create/output")}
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
