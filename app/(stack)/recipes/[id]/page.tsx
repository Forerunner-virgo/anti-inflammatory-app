"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ScoreBadge } from "@/components/ui/ScoreBadge";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useApp } from "@/lib/store";
import type { Recipe } from "@/lib/types";

export default function RecipeDetailPage() {
  const params = useParams();
  const id = decodeURIComponent(params.id as string);
  const { getRecipe, setRecipeCache, isFavorite, toggleFavorite } = useApp();
  const [recipe, setRecipe] = useState<Recipe | null | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cached = getRecipe(id);
    if (cached) {
      setRecipe(cached);
      return;
    }

    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/recipes/${encodeURIComponent(id)}`);
        if (!res.ok) {
          const body = (await res.json().catch(() => ({}))) as {
            error?: string;
          };
          throw new Error(body.error ?? "加载失败");
        }
        const data = (await res.json()) as { recipe: Recipe };
        if (!cancelled) {
          setRecipe(data.recipe);
          setRecipeCache(data.recipe);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "无法加载菜谱");
          setRecipe(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [id, getRecipe, setRecipeCache]);

  if (loading || recipe === undefined) {
    return (
      <div className="flex min-h-[50dvh] flex-col items-center justify-center gap-3 px-5">
        <div className="h-10 w-10 animate-pulse rounded-full border-2 border-sage/30 border-t-sage" />
        <p className="font-brush text-lg text-ink-muted">载入菜谱…</p>
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="px-5 py-10 text-center">
        <p className="text-ink-muted">{error ?? "菜谱未找到"}</p>
        <Link href="/recipes" className="mt-4 inline-block text-sage">
          返回膳单
        </Link>
      </div>
    );
  }

  const favorited = isFavorite(recipe.id);

  return (
    <div className="pb-8">
      <div
        className={`relative h-52 overflow-hidden bg-gradient-to-br ${recipe.imageGradient}`}
      >
        {recipe.imageUrl ? (
          <Image
            src={recipe.imageUrl}
            alt={recipe.name}
            fill
            className="object-cover"
            sizes="390px"
            priority
            unoptimized
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-6xl opacity-90">{recipe.imageEmoji}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-ink/10 to-transparent" />
        <div className="absolute left-5 right-5 top-3 flex items-center justify-between">
          <Link
            href="/recipes"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-white/70 text-ink-soft"
          >
            ←
          </Link>
          <button
            type="button"
            onClick={() => toggleFavorite(recipe.id)}
            className={`flex h-9 w-9 items-center justify-center rounded-full border bg-white/70 text-lg ${
              favorited ? "border-wood text-wood" : "border-white/50 text-ink-muted"
            }`}
            aria-label={favorited ? "取消收藏" : "收藏"}
          >
            {favorited ? "★" : "☆"}
          </button>
        </div>
        <div className="absolute bottom-4 left-5 right-5">
          <div className="flex items-center gap-2">
            <ScoreBadge score={recipe.score} />
            {recipe.source === "themealdb" && (
              <span className="rounded-full bg-white/80 px-2 py-0.5 text-[9px] text-ink-muted">
                TheMealDB
              </span>
            )}
          </div>
          <h1 className="mt-2 font-brush text-3xl text-white drop-shadow-sm">
            {recipe.name}
          </h1>
          <p className="mt-1 text-[12px] text-white/90">
            ⏱ {recipe.cookTime} 分钟 · 🔥 {recipe.calories} · 💪 {recipe.protein}
          </p>
        </div>
      </div>

      <div className="space-y-6 px-5 pt-5">
        <p className="text-[13px] leading-relaxed text-ink-soft">
          {recipe.summary}
        </p>

        <section>
          <SectionLabel title="食材用量" />
          <ul className="divide-y divide-border/80 rounded-2xl border border-border bg-white/40">
            {recipe.ingredients.map((item) => (
              <li
                key={`${item.name}-${item.amount}`}
                className="flex justify-between px-4 py-2.5 text-[13px]"
              >
                <span className="text-ink">{item.name}</span>
                <span className="text-ink-muted">{item.amount}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <SectionLabel title="烹调步骤" />
          <ol className="space-y-3">
            {recipe.steps.map((step, i) => (
              <li
                key={i}
                className="flex gap-3 rounded-xl border border-border bg-white/30 p-3"
              >
                <span className="font-brush text-lg text-wood">{i + 1}</span>
                <p className="flex-1 text-[13px] leading-relaxed text-ink-soft">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <SectionLabel title="抗炎成分" subtitle="药食同源 · 科学释疑" />
          <div className="space-y-2">
            {recipe.antiInflammatory.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-sage/20 bg-sage/5 p-3.5"
              >
                <h3 className="text-[13px] font-medium text-sage">
                  {item.name}
                </h3>
                <p className="mt-1 text-[12px] leading-relaxed text-ink-soft">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionLabel title="营养价值" />
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-border bg-white/35 p-3 text-center">
              <p className="text-[10px] text-ink-muted">热量</p>
              <p className="mt-1 text-[12px] font-medium text-ink">
                {recipe.calories}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-white/35 p-3 text-center">
              <p className="text-[10px] text-ink-muted">蛋白质</p>
              <p className="mt-1 text-[12px] font-medium text-ink">
                {recipe.protein}
              </p>
            </div>
            {recipe.nutrition.slice(0, 2).map((n) => (
              <div
                key={n.label}
                className="rounded-xl border border-border bg-white/35 p-3 text-center"
              >
                <p className="text-[10px] text-ink-muted">{n.label}</p>
                <p className="mt-1 text-[12px] font-medium text-ink">{n.value}</p>
              </div>
            ))}
          </div>
        </section>

        <button
          type="button"
          onClick={() => toggleFavorite(recipe.id)}
          className="w-full rounded-2xl border border-wood/40 bg-wood/10 py-3.5 font-brush text-xl tracking-widest text-ink active:bg-wood/20"
        >
          {favorited ? "已收入膳单" : "收藏此菜谱"}
        </button>
      </div>
    </div>
  );
}
