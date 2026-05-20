"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { IngredientSketch, SketchBamboo, SketchTeapot } from "@/app/components/SketchDecor";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { KITCHENWARE, TIME_OPTIONS, TODAY_PICKS } from "@/lib/data";
import { useApp } from "@/lib/store";
import type { KitchenwareId } from "@/lib/types";

const QUICK_TAGS = ["番茄", "豆腐", "香菇", "燕麦", "紫薯"];

export default function HomePage() {
  const router = useRouter();
  const { session, setSession } = useApp();
  const [isGenerating, setIsGenerating] = useState(false);

  const { ingredients, kitchenware, cookTime } = session;

  const handleGenerate = () => {
    setIsGenerating(true);
    router.push("/recipes?generated=1");
    setTimeout(() => setIsGenerating(false), 800);
  };

  const addQuickTag = (tag: string) => {
    const parts = ingredients
      .split(/[,，、\s]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.includes(tag)) return;
    setSession({
      ingredients: parts.length ? `${ingredients}、${tag}` : tag,
    });
  };

  return (
    <div className="relative">
      <SketchBamboo />

      <header className="relative mb-7 text-center">
        <p className="mb-1 text-[10px] tracking-[0.35em] text-ink-muted">
          东方养生 · 抗炎膳食
        </p>
        <h1 className="font-brush text-[2.75rem] leading-none tracking-widest text-ink">
          养膳
        </h1>
        <p className="mt-2 text-[12px] leading-relaxed text-ink-soft">
          以时令入馔，借 AI 调和身心
        </p>
        <div className="mx-auto mt-4 flex w-16 items-center justify-center gap-1">
          <span className="h-px flex-1 bg-border" /> 
          <SketchTeapot />
          <span className="h-px flex-1 bg-border" />
        </div>
      </header>

      <section className="mb-6">
        <SectionLabel
          num="壹"
          title="家中食材"
          subtitle="以顿号或逗号分隔，如：豆腐、菠菜"
        />
        <div className="rounded-2xl border border-border bg-white/40 p-4 backdrop-blur-sm">
          <textarea
            value={ingredients}
            onChange={(e) => setSession({ ingredients: e.target.value })}
            placeholder="写下您冰箱里的食材…"
            rows={3}
            className="w-full resize-none bg-transparent text-[14px] leading-relaxed text-ink placeholder:text-ink-muted/70 focus:outline-none"
          />
          <div className="mt-3 flex flex-wrap gap-1.5">
            {QUICK_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => addQuickTag(tag)}
                className="rounded-full border border-border bg-rice/80 px-2.5 py-1 text-[11px] text-ink-soft transition-colors active:bg-sage/15"
              >
                + {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mb-6">
        <SectionLabel num="贰" title="择器而烹" />
        <div className="grid grid-cols-3 gap-2">
          {KITCHENWARE.map((item) => {
            const active = kitchenware === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setSession({ kitchenware: item.id as KitchenwareId })
                }
                className={`flex flex-col items-center gap-1 rounded-xl border py-3 transition-all ${
                  active
                    ? "border-sage bg-sage/10 text-ink shadow-sm"
                    : "border-border bg-white/30 text-ink-soft"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-[11px]">{item.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="mb-7">
        <SectionLabel
          num="叁"
          title="火候时辰"
          subtitle={`约 ${cookTime} 分钟`}
        />
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {TIME_OPTIONS.map((opt) => {
            const active = cookTime === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setSession({ cookTime: opt.value })}
                className={`shrink-0 rounded-full border px-3.5 py-2 text-[12px] transition-all ${
                  active
                    ? "border-wood bg-wood/15 text-ink"
                    : "border-border bg-white/30 text-ink-muted"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        <input
          type="range"
          min={15}
          max={90}
          step={15}
          value={cookTime}
          onChange={(e) => setSession({ cookTime: Number(e.target.value) })}
          className="mt-4 h-1 w-full cursor-pointer appearance-none rounded-full bg-border accent-sage"
        />
      </section>

      <button
        type="button"
        onClick={handleGenerate}
        disabled={isGenerating}
        className="group relative mb-8 w-full overflow-hidden rounded-2xl border border-sage/30 bg-sage py-4 text-center shadow-[0_4px_20px_rgba(122,139,110,0.25)] transition-transform active:scale-[0.98] disabled:opacity-80"
      >
        <span className="font-brush text-2xl tracking-[0.2em] text-white">
          {isGenerating ? "推演中…" : "AI 生成菜谱"}
        </span>
        <span className="mt-1 block text-[11px] text-white/80">
          顺应体质 · 抗炎为本
        </span>
      </button>

      <section className="pb-4">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <p className="text-[10px] tracking-[0.25em] text-ink-muted">
              今日宜食
            </p>
            <h2 className="font-brush text-2xl text-ink">抗炎食材</h2>
          </div>
          <span className="text-[10px] text-ink-muted">
            {new Date().toLocaleDateString("zh-CN", {
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>

        <div className="space-y-2.5">
          {TODAY_PICKS.map((item) => (
            <article
              key={item.id}
              className="flex items-center gap-3 rounded-2xl border border-border/90 bg-white/35 px-3 py-2.5 backdrop-blur-sm"
            >
              <IngredientSketch type={item.name} />
              <div className="min-w-0 flex-1">
                <Link href={`/ingredients/${item.id}`} className="block">
                  <div className="flex items-center gap-2">
                    <h3 className="text-[14px] font-medium text-ink">
                      {item.name}
                    </h3>
                    <span className="rounded border border-sage/30 bg-sage/10 px-1.5 py-0.5 text-[9px] text-sage">
                      {item.nature}
                    </span>
                  </div>
                  <p className="truncate text-[11px] text-ink-muted">
                    {item.compound} · {item.summary.slice(0, 18)}…
                  </p>
                </Link>
              </div>
              <button
                type="button"
                onClick={() => addQuickTag(item.name)}
                className="shrink-0 rounded-lg border border-border px-2 py-1 text-[10px] text-ink-soft active:bg-rice-deep"
              >
                加入
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
