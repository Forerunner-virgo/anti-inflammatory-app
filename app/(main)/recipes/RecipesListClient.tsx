"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { RecipeCard } from "@/components/ui/RecipeCard";
import { RecipesError } from "@/components/ui/RecipesError";
import { RecipesLoading } from "@/components/ui/RecipesLoading";
import { useApp } from "@/lib/store";

export default function RecipesListClient() {
  const searchParams = useSearchParams();
  const {
    session,
    recipes,
    recipesLoading,
    recipesError,
    recipesNotice,
    searchMeta,
    fetchRecipes,
  } = useApp();

  const forceFetch = searchParams.get("generated") === "1";

  useEffect(() => {
    fetchRecipes(forceFetch);
  }, [fetchRecipes, forceFetch, session.ingredients]);

  const ingredientPreview = session.ingredients.trim() || "未指定食材";

  return (
    <div className="pb-4">
      <header className="mb-5 pt-1">
        <p className="text-[10px] tracking-[0.3em] text-ink-muted">AI 膳单</p>
        <h1 className="font-brush text-3xl text-ink">推荐菜谱</h1>
        <p className="mt-2 rounded-xl border border-border bg-white/40 px-3 py-2 text-[12px] leading-relaxed text-ink-soft">
          根据您的食材：
          <span className="text-ink">「{ingredientPreview}」</span>
          {recipesLoading ? (
            <span className="text-ink-muted"> · 正在搜索…</span>
          ) : (
            <span>
              {" "}
              · 共 {recipes.length} 道
              {searchMeta && (
                <span className="text-ink-muted">
                  （东方精选 {searchMeta.mockCount}
                  {searchMeta.apiCount > 0
                    ? ` · 国际 ${searchMeta.apiCount}`
                    : ""}
                  ）
                </span>
              )}
            </span>
          )}
        </p>
      </header>

      {searchParams.get("generated") === "1" && !recipesLoading && !recipesError && (
        <div className="mb-4 rounded-xl border border-sage/30 bg-sage/10 px-3 py-2 text-center text-[11px] text-sage">
          ✓ 已根据食材生成推荐，含 TheMealDB 国际菜谱
        </div>
      )}

      {recipesNotice && !recipesError && (
        <div className="mb-4 rounded-xl border border-wood/30 bg-wood/10 px-3 py-2 text-[11px] leading-relaxed text-ink-soft">
          {recipesNotice}
        </div>
      )}

      {recipesLoading && <RecipesLoading />}

      {recipesError && !recipesLoading && (
        <RecipesError message={recipesError} onRetry={() => fetchRecipes(true)} />
      )}

      {!recipesLoading && !recipesError && (
        <div className="space-y-4">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}

      {!recipesLoading && !recipesError && recipes.length === 0 && (
        <div className="py-12 text-center text-[13px] text-ink-muted">
          <p>暂无匹配菜谱</p>
          <Link href="/" className="mt-2 inline-block text-sage underline">
            回首页输入食材
          </Link>
        </div>
      )}

      {!recipesLoading && (
        <button
          type="button"
          onClick={() => fetchRecipes(true)}
          className="mt-6 w-full rounded-2xl border border-border py-3 text-center text-[13px] text-ink-soft active:bg-rice-deep"
        >
          刷新搜索
        </button>
      )}

      <Link
        href="/"
        className="mt-3 block w-full rounded-2xl border border-sage/20 bg-sage/5 py-3 text-center text-[13px] text-sage active:bg-sage/10"
      >
        重新选料生成
      </Link>
    </div>
  );
}
