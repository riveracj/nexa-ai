import { Placeholder } from "@/components/placeholder";
import { TEMPLATES, getPreset, getStyle } from "@/lib/presets";

export default function Templates() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14 md:px-10">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Templates</h1>
        <p className="mt-3 text-muted">
          Pre-configured showcases — preset, style, motion and output in one tap.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {TEMPLATES.map((template) => (
          <article
            key={template.id}
            className="group overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-border-strong"
          >
            <Placeholder variant={template.styleId} className="aspect-[4/5]" />
            <div className="p-4">
              <h2 className="text-sm font-medium">{template.name}</h2>
              <p className="mt-1 text-xs text-muted">
                {getPreset(template.presetId).name} · {getStyle(template.styleId).name}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
