"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/create/showcase", label: "New Showcase", icon: "＋" },
  { href: "/projects", label: "Projects", icon: "▦" },
  { href: "/templates", label: "Templates", icon: "✦" },
];

function NavLink({ href, label, icon }: { href: string; label: string; icon: string }) {
  const pathname = usePathname();
  const active = pathname === href || (href !== "/" && pathname.startsWith(href));
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
        active
          ? "bg-surface-3 text-foreground"
          : "text-muted hover:bg-surface-2 hover:text-foreground"
      }`}
    >
      <span className="w-4 text-center text-xs opacity-80">{icon}</span>
      {label}
    </Link>
  );
}

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-border bg-surface md:flex">
      <div className="flex h-16 items-center gap-2.5 px-6">
        <span className="text-lg text-accent">✦</span>
        <span className="text-sm font-semibold tracking-[0.18em] uppercase">Nexa</span>
      </div>

      <div className="px-4 pb-4">
        <Link
          href="/create/showcase"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          ＋ New Showcase
        </Link>
      </div>

      <nav className="flex flex-col gap-1 px-4">
        {NAV.filter((n) => n.label !== "New Showcase").map((item) => (
          <NavLink key={item.href} {...item} />
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-1 px-4 pb-6">
        <div className="mb-3 rounded-2xl border border-border bg-surface-2 p-4">
          <p className="text-xs text-muted">Credits</p>
          <p className="mt-1 text-xl font-semibold">128</p>
          <button className="mt-3 w-full rounded-lg border border-border-strong py-1.5 text-xs font-medium transition-colors hover:bg-surface-3">
            Upgrade
          </button>
        </div>
        <NavLink href="/settings" label="Settings" icon="⚙" />
        <div className="mt-2 flex items-center gap-3 rounded-xl px-3 py-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface-2 text-xs font-semibold">
            A
          </span>
          <div className="text-xs leading-tight">
            <p className="font-medium">Alex Studio</p>
            <p className="text-muted">Pro plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export function MobileTopbar() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-background/80 px-5 backdrop-blur md:hidden">
      <Link href="/" className="flex items-center gap-2">
        <span className="text-accent">✦</span>
        <span className="text-sm font-semibold tracking-[0.18em] uppercase">Nexa</span>
      </Link>
      <span className="rounded-full border border-border bg-surface-2 px-3 py-1 text-xs text-muted">
        128 credits
      </span>
    </header>
  );
}
