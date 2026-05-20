"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useApp } from "@/lib/store";
import { MOCK_RECIPES } from "@/lib/mock-recipes";
import { ScoreBadge } from "@/components/ui/ScoreBadge";

export default function ProfilePage() {
  const {
    favorites,
    dietRecords,
    weeklyStats,
    preferences,
    setPreferences,
    getRecipe,
  } = useApp();

  const favoriteRecipes = useMemo(() => {
    return favorites
      .map((id) => getRecipe(id) ?? MOCK_RECIPES.find((r) => r.id === id))
      .filter(Boolean);
  }, [favorites, getRecipe]);

  const avgScore = Math.round(
    weeklyStats.reduce((a, b) => a + b.score, 0) / weeklyStats.length,
  );

  return (
    <div className="pb-4">
      <header className="mb-6 pt-1 text-center">
        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full border-2 border-border bg-white/50 font-brush text-3xl text-wood">
          膳
        </div>
        <h1 className="font-brush text-2xl text-ink">我的养膳</h1>
        <p className="mt-1 text-[11px] text-ink-muted">抗炎之路，日日精进</p>
      </header>

      {/* 每周统计 */}
      <section className="mb-6 rounded-2xl border border-border bg-white/40 p-4">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <p className="text-[10px] tracking-widest text-ink-muted">
              本周抗炎
            </p>
            <p className="font-brush text-2xl text-sage">{avgScore}</p>
          </div>
          <span className="text-[10px] text-ink-muted">综合均值</span>
        </div>
        <div className="flex items-end justify-between gap-1.5 h-24">
          {weeklyStats.map((d) => (
            <div key={d.day} className="flex flex-1 flex-col items-center gap-1">
              <div
                className="w-full max-w-[28px] rounded-t-md bg-sage/70 transition-all"
                style={{ height: `${(d.score / 100) * 72}px` }}
              />
              <span className="text-[9px] text-ink-muted">周{d.day}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 收藏 */}
      <section className="mb-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-brush text-xl text-ink">收藏菜谱</h2>
          <span className="text-[11px] text-ink-muted">{favorites.length} 道</span>
        </div>
        {favoriteRecipes.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border py-6 text-center text-[12px] text-ink-muted">
            尚无收藏，在菜谱详情页点击 ☆
          </p>
        ) : (
          <div className="space-y-2">
            {favoriteRecipes.map((recipe) =>
              recipe ? (
                <Link
                  key={recipe.id}
                  href={`/recipes/${encodeURIComponent(recipe.id)}`}
                  className="flex items-center justify-between rounded-xl border border-border bg-white/35 px-3 py-3"
                >
                  <div>
                    <p className="text-[14px] font-medium text-ink">
                      {recipe.name}
                    </p>
                    <p className="text-[11px] text-ink-muted">
                      {recipe.cookTime} 分钟
                    </p>
                  </div>
                  <ScoreBadge score={recipe.score} />
                </Link>
              ) : null,
            )}
          </div>
        )}
      </section>

      {/* 饮食记录 */}
      <section className="mb-6">
        <h2 className="mb-3 font-brush text-xl text-ink">饮食记录</h2>
        <div className="space-y-2">
          {dietRecords.slice(0, 5).map((record) => (
            <div
              key={record.id}
              className="rounded-xl border border-border bg-white/35 px-3 py-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-[12px] text-ink-muted">{record.date}</span>
                <ScoreBadge score={record.score} />
              </div>
              <p className="mt-1 text-[13px] font-medium text-ink">
                {record.meal}
              </p>
              <p className="mt-0.5 text-[11px] text-ink-soft">
                {record.items.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 偏好设置 */}
      <section>
        <h2 className="mb-3 font-brush text-xl text-ink">偏好设置</h2>
        <div className="rounded-2xl border border-border bg-white/40 divide-y divide-border/80">
          {(
            [
              { key: "lowSalt" as const, label: "低盐清淡" },
              { key: "vegetarian" as const, label: "偏素食" },
              { key: "noSpicy" as const, label: "忌辛辣" },
              { key: "preferSoup" as const, label: "偏好汤羹" },
            ] as const
          ).map(({ key, label }) => (
            <label
              key={key}
              className="flex cursor-pointer items-center justify-between px-4 py-3.5"
            >
              <span className="text-[13px] text-ink-soft">{label}</span>
              <input
                type="checkbox"
                checked={preferences[key]}
                onChange={(e) =>
                  setPreferences({ [key]: e.target.checked })
                }
                className="h-5 w-5 rounded border-border accent-sage"
              />
            </label>
          ))}
        </div>
      </section>
    </div>
  );
}
