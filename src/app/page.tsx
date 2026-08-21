import Link from "next/link";
import { Placeholder } from "@/components/placeholder";
import { PROJECTS, getPreset } from "@/lib/presets";

const STATUS_STYLES: Record<string, string> = {
  Completed: "border-accent/40 bg-accent-soft text-accent",
  Generating: "border-blue-400/30 bg-blue-400/10 text-blue-300",
  Draft: "border-border bg-surface-2 text-muted",
};

export default function Dashboard() {
  const recent = PROJECTS.slice(0, 4);

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 md:px-10">
      <section className="max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
          Create a Showcase
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Turn your reference into polished AI fashion content — images and short
          videos, without touching a single prompt.
        </p>
        <Link
          href="/create/showcase"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          ＋ New Showcase
        </Link>
      </section>

      <section className="mt-16">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-medium uppercase tracking-[0.16em] text-muted">
            Recent Projects
          </h2>
          <Link href="/projects" className="text-xs text-muted transition-colors hover:text-foreground">
            View all →
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {recent.map((project) => (
            <Link
              key={project.id}
              href="/projects"
              className="group overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-border-strong"
            >
              <Placeholder variant={project.presetId} className="aspect-[3/4]" />
              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="truncate text-sm font-medium">{project.name}</h3>
                  <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] ${STATUS_STYLES[project.status]}`}>
                    {project.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted">
                  {getPreset(project.presetId).name} · {project.updated}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
