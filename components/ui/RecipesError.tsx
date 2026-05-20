export function RecipesError({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="rounded-2xl border border-wood/40 bg-wood/10 px-4 py-6 text-center">
      <p className="font-brush text-xl text-wood">未能载入</p>
      <p className="mt-2 text-[12px] leading-relaxed text-ink-soft">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 rounded-full border border-sage bg-sage px-6 py-2 text-[13px] text-white active:opacity-90"
      >
        重新搜索
      </button>
    </div>
  );
}
