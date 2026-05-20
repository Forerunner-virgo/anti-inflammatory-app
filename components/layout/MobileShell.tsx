"use client";

import { SketchBamboo } from "@/app/components/SketchDecor";

export function MobileShell({
  children,
  footer,
  showBamboo = false,
  noPadding = false,
}: {
  children: React.ReactNode;
  footer?: React.ReactNode;
  showBamboo?: boolean;
  noPadding?: boolean;
}) {
  return (
    <div className="flex min-h-dvh justify-center bg-rice-deep px-3 py-4 sm:py-8">
      <div className="paper-texture relative flex w-full max-w-[390px] min-h-[calc(100dvh-2rem)] flex-col overflow-hidden rounded-[2rem] border border-border/80 shadow-[0_8px_40px_rgba(44,40,36,0.08)]">
        <div className="flex shrink-0 items-center justify-between px-6 pb-1 pt-3 text-[11px] text-ink-muted">
          <span className="font-medium tracking-wide">9:41</span>
          <div className="flex items-center gap-1">
            <span className="h-2.5 w-3.5 rounded-sm border border-ink-muted/60" />
            <span className="h-2.5 w-3 rounded-sm border border-ink-muted/60" />
            <span className="ml-0.5 flex h-2.5 w-5 items-center rounded-[3px] border border-ink-muted/60 px-0.5">
              <span className="h-full w-3/4 rounded-[2px] bg-ink-muted/40" />
            </span>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col">
          <div
            className={`relative flex-1 overflow-y-auto overscroll-contain ${noPadding ? "" : "px-5"}`}
          >
            {showBamboo && <SketchBamboo />}
            {children}
          </div>
          {footer}
        </div>

        <div className="flex shrink-0 justify-center pb-1 pt-1">
          <div className="h-1 w-28 rounded-full bg-ink/15" />
        </div>
      </div>
    </div>
  );
}
