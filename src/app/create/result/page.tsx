"use client";

import { useState } from "react";
import Link from "next/link";
import { Placeholder } from "@/components/placeholder";

export default function FinalResult() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-6 py-14 md:px-10">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Your Showcase</h1>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[380px_1fr]">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause video" : "Play video"}
          className="group relative aspect-[9/16] max-h-[520px] w-full overflow-hidden rounded-3xl border border-border"
        >
          <Placeholder variant="fashion-reel" label={playing ? "Playing" : "Video"} className="h-full w-full" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-border-strong bg-background/70 text-xl backdrop-blur transition-transform group-hover:scale-105">
              {playing ? "❚❚" : "▶"}
            </span>
          </span>
        </button>

        <div className="flex flex-col">
          <p className="text-lg font-medium">Outfit Showcase</p>
          <p className="mt-1.5 text-sm text-muted">Studio Clean · 9:16 · 8 seconds</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              className="rounded-xl bg-foreground px-8 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Download
            </button>
            <Link
              href="/create/showcase"
              className="rounded-xl border border-border-strong bg-surface-2 px-6 py-3 text-sm font-medium transition-colors hover:bg-surface-3"
            >
              Create Another
            </Link>
            <Link
              href="/projects"
              className="rounded-xl border border-border-strong bg-surface-2 px-6 py-3 text-sm font-medium transition-colors hover:bg-surface-3"
            >
              Save Project
            </Link>
          </div>

          <div className="mt-12 border-t border-border pt-8">
            <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-muted">Project assets</h2>
            <ul className="mt-4 space-y-3">
              {[
                { label: "Reference", variant: "outfit-showcase", tag: "Original" },
                { label: "Generated Image", variant: "outfit-showcase", tag: "Image" },
                { label: "Generated Video", variant: "fashion-reel", tag: "Video" },
              ].map((asset) => (
                <li
                  key={asset.label}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-3 pr-5"
                >
                  <Placeholder variant={asset.variant} className="h-14 w-11 shrink-0 rounded-lg" />
                  <span className="text-sm">{asset.label}</span>
                  <span className="ml-auto rounded-full border border-border bg-surface-2 px-2.5 py-0.5 text-[10px] whitespace-nowrap text-muted">
                    {asset.tag}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
