"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ASPECTS, DURATIONS } from "@/lib/presets";

function OptionGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-xs font-medium uppercase tracking-[0.16em] text-muted">{label}</h2>
      <div className="mt-4 flex flex-wrap gap-2.5">{children}</div>
    </section>
  );
}

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-xl border px-5 py-2.5 text-sm transition-colors ${
        active
          ? "border-accent bg-accent-soft font-medium text-accent"
          : "border-border bg-surface-2 text-muted hover:border-border-strong hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}

export default function OutputConfiguration() {
  const router = useRouter();
  const [content, setContent] = useState<"image" | "video">("video");
  const [aspect, setAspect] = useState<string>("9:16");
  const [variations, setVariations] = useState(2);
  const [duration, setDuration] = useState<number>(8);

  return (
    <div className="mx-auto max-w-3xl px-6 py-14 md:px-10">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Output</h1>
        <p className="mt-3 text-muted">Keep it simple — the studio handles the rest.</p>
      </header>

      <div className="mt-10 space-y-9 rounded-3xl border border-border bg-surface p-7 md:p-9">
        <OptionGroup label="Content">
          <Pill active={content === "image"} onClick={() => setContent("image")}>
            Image
          </Pill>
          <Pill active={content === "video"} onClick={() => setContent("video")}>
            Image + Video
          </Pill>
        </OptionGroup>

        <OptionGroup label="Aspect Ratio">
          {ASPECTS.map((a) => (
            <Pill key={a} active={aspect === a} onClick={() => setAspect(a)}>
              {a}
            </Pill>
          ))}
        </OptionGroup>

        <OptionGroup label="Image Variations">
          {[1, 2, 4].map((v) => (
            <Pill key={v} active={variations === v} onClick={() => setVariations(v)}>
              {v}
            </Pill>
          ))}
        </OptionGroup>

        {content === "video" && (
          <OptionGroup label="Video Duration">
            {DURATIONS.map((d) => (
              <Pill key={d} active={duration === d} onClick={() => setDuration(d)}>
                {d}s
              </Pill>
            ))}
          </OptionGroup>
        )}

        <div className="flex items-center justify-between rounded-xl border border-border bg-surface-2 px-5 py-4">
          <span className="text-sm text-muted">AI workflow</span>
          <span className="flex items-center gap-2 text-sm font-medium">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            Automatic
          </span>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-end gap-4">
        <Link href="/create/style" className="text-xs text-muted transition-colors hover:text-foreground">
          ← Back
        </Link>
        <button
          type="button"
          onClick={() => router.push("/create/generating")}
          className="rounded-xl bg-foreground px-10 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          Generate ✦
        </button>
      </div>
    </div>
  );
}
