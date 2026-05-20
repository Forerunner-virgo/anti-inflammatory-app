"use client";

import Image from "next/image";
import Link from "next/link";
import { ScoreBadge } from "./ScoreBadge";
import type { Recipe } from "@/lib/types";

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link
      href={`/recipes/${encodeURIComponent(recipe.id)}`}
      className="block overflow-hidden rounded-2xl border border-border bg-white/40 transition-transform active:scale-[0.99]"
    >
      <div
        className={`relative h-40 overflow-hidden bg-gradient-to-br ${recipe.imageGradient}`}
      >
        {recipe.imageUrl ? (
          <Image
            src={recipe.imageUrl}
            alt={recipe.name}
            fill
            className="object-cover"
            sizes="390px"
            unoptimized
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-5xl opacity-90">{recipe.imageEmoji}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
        <div className="absolute right-3 top-3">
          <ScoreBadge score={recipe.score} />
        </div>
        {recipe.source === "themealdb" && (
          <span className="absolute left-3 top-3 rounded-full border border-white/40 bg-white/80 px-2 py-0.5 text-[9px] text-ink-muted backdrop-blur-sm">
            国际精选
          </span>
        )}
      </div>
      <div className="p-3.5">
        <h3 className="text-[15px] font-medium text-ink">{recipe.name}</h3>
        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] text-ink-muted">
          <span>⏱ {recipe.cookTime} 分钟</span>
          <span>🔥 {recipe.calories}</span>
          <span>💪 {recipe.protein}</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {recipe.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-rice/80 px-2 py-0.5 text-[10px] text-ink-soft"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
