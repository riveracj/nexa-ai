"use client";

import { useState } from "react";
import Link from "next/link";
import { Placeholder } from "@/components/placeholder";
import { useReference } from "@/lib/reference";

const VARIATIONS = ["outfit-showcase", "fashion-editorial", "product-modeling"];

export default function ImageReview() {
  const [index, setIndex] = useState(0);
  const [compare, setCompare] = useState(false);
  const reference = useReference();

  const prev = () => setIndex((i) => (i - 1 + VARIATIONS.length) % VARIATIONS.length);
  const next = () => setIndex((i) => (i + 1) % VARIATIONS.length);

  return (
    <div className="mx-auto max-w-5xl px-6 py-14 md:px-10">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Your Showcase</h1>
          <p className="mt-3 text-muted">
            Variation {index + 1} of {VARIATIONS.length}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCompare((c) => !c)}
          className={`rounded-xl border px-4 py-2 text-xs transition-colors ${
            compare
              ? "border-accent bg-accent-soft text-accent"
              : "border-border text-muted hover:border-border-strong hover:text-foreground"
          }`}
        >
          Compare with reference
        </button>
      </header>

      <div className={`mt-10 grid gap-4 ${compare ? "lg:grid-cols-[1fr_280px]" : ""}`}>
        <div className="relative overflow-hidden rounded-3xl border border-border">
          <Placeholder variant={VARIATIONS[index]} label={`Variation ${index + 1}`} className="aspect-[3/4] max-h-[70vh] w-full" />
          <button
            type="button"
            aria-label="Previous variation"
            onClick={prev}
            className="absolute top-1/2 left-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border-strong bg-background/70 backdrop-blur transition-colors hover:bg-surface-3"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next variation"
            onClick={next}
            className="absolute top-1/2 right-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border-strong bg-background/70 backdrop-blur transition-colors hover:bg-surface-3"
          >
            →
          </button>
        </div>

        {compare && (
          <div className="overflow-hidden rounded-3xl border border-border">
            {reference ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={reference} alt="Reference" className="aspect-[3/4] w-full object-cover" />
            ) : (
              <>
                <Placeholder variant="outfit-showcase" label="Reference" className="aspect-[3/4]" />
              </>
            )}
            <p className="border-t border-border bg-surface px-4 py-2.5 text-xs text-muted">Original reference</p>
          </div>
        )}
      </div>

      <section className="mt-8 max-w-md">
        <div className="flex items-center justify-between text-xs text-muted">
          <span>Reference Match</span>
          <span className="font-medium text-foreground">{90 - index * 4}%</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-3">
          <div
            className="h-full rounded-full bg-accent transition-all duration-500"
            style={{ width: `${90 - index * 4}%` }}
          />
        </div>
      </section>

      <footer className="mt-10 flex flex-wrap items-center gap-3">
        <Link
          href="/create/generating"
          className="rounded-xl border border-border-strong bg-surface-2 px-6 py-3 text-sm font-medium transition-colors hover:bg-surface-3"
        >
          Regenerate
        </Link>
        <Link
          href="/create/animate"
          className="rounded-xl bg-foreground px-8 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          Use This Image →
        </Link>
        <span className="ml-auto hidden text-xs text-muted sm:block">
          Animate this image to create your video
        </span>
      </footer>
    </div>
  );
}
