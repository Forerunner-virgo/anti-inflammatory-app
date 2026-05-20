"use client";

import Link from "next/link";

export function PageHeader({
  title,
  subtitle,
  backHref = "/",
  action,
}: {
  title: string;
  subtitle?: string;
  backHref?: string;
  action?: React.ReactNode;
}) {
  return (
    <header className="mb-5 flex items-start justify-between gap-3 pt-1">
      <div className="flex min-w-0 flex-1 items-start gap-2">
        <Link
          href={backHref}
          className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-white/50 text-ink-soft active:bg-rice-deep"
          aria-label="返回"
        >
          ←
        </Link>
        <div className="min-w-0">
          <h1 className="font-brush text-2xl leading-tight text-ink">{title}</h1>
          {subtitle && (
            <p className="mt-0.5 text-[11px] text-ink-muted">{subtitle}</p>
          )}
        </div>
      </div>
      {action}
    </header>
  );
}
