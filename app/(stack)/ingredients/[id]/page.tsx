"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { IngredientSketch } from "@/app/components/SketchDecor";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ScoreBadge } from "@/components/ui/ScoreBadge";
import { getIngredientById } from "@/lib/data";
import { useApp } from "@/lib/store";

export default function IngredientDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const item = getIngredientById(id);
  const { session, setSession } = useApp();

  if (!item) {
    return (
      <div className="px-5 py-10 text-center">
        <p className="text-ink-muted">食材未找到</p>
        <Link href="/ingredients" className="mt-4 text-sage">
          返回百科
        </Link>
      </div>
    );
  }

  const addToHome = () => {
    const parts = session.ingredients
      .split(/[,，、\s]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.includes(item.name)) return;
    setSession({
      ingredients: parts.length
        ? `${session.ingredients}、${item.name}`
        : item.name,
    });
  };

  return (
    <div className="pb-8">
      <div className="border-b border-border bg-white/30 px-5 pb-6 pt-2">
        <PageHeader title={item.name} subtitle={item.categoryLabel} backHref="/ingredients" />
        <div className="mt-4 flex items-center gap-4">
          <IngredientSketch type={item.name} />
          <div>
            <ScoreBadge score={item.score} />
            <p className="mt-2 text-[12px] text-ink-soft">
              性味：<span className="text-ink">{item.nature}</span>
            </p>
            <p className="mt-1 text-[13px] font-medium text-sage">
              {item.compound}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6 px-5 pt-5">
        <p className="text-[14px] leading-relaxed text-ink-soft">{item.summary}</p>

        <section>
          <SectionLabel title="功效亮点" />
          <ul className="space-y-2">
            {item.benefits.map((b) => (
              <li
                key={b}
                className="flex items-center gap-2 rounded-xl border border-border bg-white/35 px-3 py-2 text-[13px] text-ink-soft"
              >
                <span className="text-sage">◆</span>
                {b}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <SectionLabel title="宜配食材" />
          <div className="flex flex-wrap gap-2">
            {item.pairing.map((p) => (
              <span
                key={p}
                className="rounded-full border border-wood/30 bg-wood/10 px-3 py-1 text-[12px] text-ink-soft"
              >
                {p}
              </span>
            ))}
          </div>
        </section>

        {item.caution && (
          <section className="rounded-2xl border border-wood/30 bg-wood/5 p-4">
            <p className="text-[11px] text-wood">⚠ 留意</p>
            <p className="mt-1 text-[12px] text-ink-soft">{item.caution}</p>
          </section>
        )}

        <button
          type="button"
          onClick={addToHome}
          className="w-full rounded-2xl bg-sage py-3.5 font-brush text-xl tracking-widest text-white active:opacity-90"
        >
          加入首页食材
        </button>
        <Link
          href="/"
          className="block w-full rounded-2xl border border-border py-3 text-center text-[13px] text-ink-soft"
        >
          前往首页生成菜谱
        </Link>
      </div>
    </div>
  );
}
