"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Placeholder } from "@/components/placeholder";
import { setReference } from "@/lib/reference";

const TIPS = ["Full-body image", "Clear clothing", "Good lighting"];

export default function ReferenceUpload() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  function storeAndContinue(dataUrl: string) {
    setReference(dataUrl);
    router.push("/create/preview");
  }

  function handleFile(file: File | undefined) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-14 md:px-10">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">Add your reference</h1>
        <p className="mt-3 text-muted">Outfit Showcase</p>
      </header>

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className={`mt-10 flex aspect-[16/9] w-full flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed transition-colors ${
          dragging ? "border-accent bg-accent-soft" : "border-border-strong bg-surface hover:border-border-strong"
        }`}
      >
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt="Reference preview" className="h-full w-full rounded-3xl object-cover" />
        ) : (
          <>
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-border-strong text-2xl font-light text-muted">
              ＋
            </span>
            <span className="text-sm font-medium">Upload Image</span>
            <span className="text-xs text-muted">JPG / PNG / WEBP</span>
          </>
        )}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      <div className="mt-6 flex items-center gap-6 text-xs text-muted">
        <span className="uppercase tracking-[0.14em]">Recommended</span>
        {TIPS.map((tip) => (
          <span key={tip} className="flex items-center gap-1.5">
            <span className="text-accent">✓</span> {tip}
          </span>
        ))}
      </div>

      <div className="mt-12 flex items-center justify-between">
        <button
          type="button"
          onClick={() => storeAndContinue("")}
          className="text-xs text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline"
        >
          Skip — use sample reference
        </button>
        <button
          type="button"
          disabled={!preview}
          onClick={() => preview && storeAndContinue(preview)}
          className="rounded-xl bg-foreground px-8 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-30"
        >
          Continue →
        </button>
      </div>

      {!preview && (
        <div className="mt-8 overflow-hidden rounded-2xl border border-border opacity-40">
          <Placeholder variant="outfit-showcase" label="Sample reference" className="aspect-[16/9]" />
        </div>
      )}
    </div>
  );
}
