import Link from "next/link";
import { Placeholder } from "@/components/placeholder";
import { PROJECTS, getPreset } from "@/lib/presets";

const STATUS_STYLES: Record<string, string> = {
  Completed: "border-accent/40 bg-accent-soft text-accent",
  Generating: "border-blue-400/30 bg-blue-400/10 text-blue-300",
  Draft: "border-border bg-surface-2 text-muted",
};

export default function Projects() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14 md:px-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Projects</h1>
          <p className="mt-3 text-muted">Every showcase keeps its full generation journey.</p>
        </div>
        <Link
          href="/create/showcase"
          className="rounded-xl bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          ＋ New Showcase
        </Link>
      </header>

      <div className="mt-8 flex gap-2">
        {["All", "Completed", "Generating", "Drafts"].map((tab, i) => (
          <span
            key={tab}
            className={`cursor-default rounded-full border px-4 py-1.5 text-xs ${
              i === 0
                ? "border-border-strong bg-surface-3"
                : "border-border text-muted"
            }`}
          >
            {tab}
          </span>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            className="group overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-border-strong"
          >
            <Placeholder variant={project.presetId} className="aspect-[3/4]" />
            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="truncate text-sm font-medium">{project.name}</h2>
                <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] whitespace-nowrap ${STATUS_STYLES[project.status]}`}>
                  {project.status}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted">
                {getPreset(project.presetId).name} · {project.updated}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
