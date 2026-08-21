"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Placeholder } from "@/components/placeholder";

const STAGES = [
  "Reference analyzed",
  "Showcase prepared",
  "Visual generated",
  "Checking consistency",
  "Preparing output",
];

export default function Generation() {
  const router = useRouter();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (stage >= STAGES.length) {
      const t = setTimeout(() => router.push("/create/review"), 600);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStage((s) => s + 1), 1400);
    return () => clearTimeout(t);
  }, [stage, router]);

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center overflow-hidden px-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(60% 45% at 50% 40%, rgba(217,185,138,0.08), transparent 65%)",
        }}
      />

      <div className="relative w-full max-w-md">
        <div className="mx-auto mb-10 aspect-[9/16] max-h-[300px] overflow-hidden rounded-3xl border border-border">
          <Placeholder variant="outfit-showcase" label="Generating" className="h-full w-full animate-pulse" />
        </div>

        <h1 className="text-center text-xl font-semibold tracking-tight">
          Creating your showcase...
        </h1>

        <ul className="mt-8 space-y-3.5">
          {STAGES.map((label, i) => {
            const done = i < stage;
            const active = i === stage;
            return (
              <li key={label} className="flex items-center gap-3 text-sm">
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] transition-colors ${
                    done
                      ? "border-accent/50 bg-accent-soft text-accent"
                      : active
                        ? "animate-pulse border-accent bg-accent-soft text-accent"
                        : "border-border text-muted"
                  }`}
                >
                  {done ? "✓" : active ? "●" : "○"}
                </span>
                <span className={done || active ? "" : "text-muted"}>{label}</span>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 text-center">
          <Link href="/" className="text-xs text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline">
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
}
