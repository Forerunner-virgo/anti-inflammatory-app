export function RecipesLoading() {
  return (
    <div className="space-y-4 py-2">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="animate-pulse overflow-hidden rounded-2xl border border-border bg-white/30"
        >
          <div className="h-40 bg-border/60" />
          <div className="space-y-2 p-4">
            <div className="h-4 w-2/3 rounded bg-border/70" />
            <div className="h-3 w-1/2 rounded bg-border/50" />
            <div className="flex gap-2">
              <div className="h-5 w-12 rounded-full bg-border/50" />
              <div className="h-5 w-14 rounded-full bg-border/50" />
            </div>
          </div>
        </div>
      ))}
      <p className="text-center font-brush text-lg text-ink-muted">
        正在为您推演抗炎菜谱…
      </p>
    </div>
  );
}
