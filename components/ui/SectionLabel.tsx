export function SectionLabel({
  num,
  title,
  subtitle,
}: {
  num?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-3 flex items-baseline gap-2">
      {num && <span className="font-brush text-lg text-wood">{num}</span>}
      <div>
        <h2 className="text-[15px] font-medium tracking-wide text-ink">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-0.5 text-[11px] text-ink-muted">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
