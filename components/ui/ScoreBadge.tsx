export function ScoreBadge({ score }: { score: number }) {
  const tone =
    score >= 93 ? "bg-sage/15 text-sage border-sage/30" : "bg-wood/15 text-wood border-wood/30";

  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded-full border px-2 py-0.5 text-[10px] font-medium ${tone}`}
    >
      <span className="font-brush text-xs">抗炎</span>
      {score}
    </span>
  );
}
