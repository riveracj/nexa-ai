"use client";

import { usePathname } from "next/navigation";

const STEPS = [
  { segment: "showcase", label: "Showcase" },
  { segment: "upload", label: "Reference" },
  { segment: "preview", label: "Preview" },
  { segment: "style", label: "Style" },
  { segment: "output", label: "Output" },
  { segment: "generating", label: "Generate" },
  { segment: "review", label: "Review" },
  { segment: "animate", label: "Animate" },
  { segment: "result", label: "Result" },
];

export function StepProgress() {
  const pathname = usePathname();
  const current = pathname.split("/").pop() ?? "";
  const index = STEPS.findIndex((s) => s.segment === current);

  return (
    <div className="border-b border-border bg-surface/60 backdrop-blur">
      <ol className="mx-auto flex max-w-5xl items-center gap-1 overflow-x-auto px-6 py-4 text-xs">
        {STEPS.map((step, i) => {
          const state = i < index ? "done" : i === index ? "active" : "todo";
          return (
            <li key={step.segment} className="flex items-center gap-1 whitespace-nowrap">
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] ${
                  state === "done"
                    ? "border-accent/50 bg-accent-soft text-accent"
                    : state === "active"
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-muted"
                }`}
              >
                {state === "done" ? "✓" : i + 1}
              </span>
              <span className={state === "todo" ? "text-muted" : "font-medium"}>{step.label}</span>
              {i < STEPS.length - 1 && <span className="mx-1.5 text-border-strong">—</span>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
