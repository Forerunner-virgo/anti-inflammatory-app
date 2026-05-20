"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { IngredientSketch } from "@/app/components/SketchDecor";
import { INGREDIENT_CATEGORIES, INGREDIENTS_DB } from "@/lib/data";
import { ScoreBadge } from "@/components/ui/ScoreBadge";

export default function IngredientsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");

  const filtered = useMemo(() => {
    return INGREDIENTS_DB.filter((item) => {
      const matchCat = category === "all" || item.category === category;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.name.includes(query) ||
        item.compound.includes(query) ||
        item.summary.includes(query) ||
        item.categoryLabel.includes(query);
      return matchCat && matchQuery;
    });
  }, [query, category]);

  const grouped = useMemo(() => {
    if (category !== "all") {
      const cat = INGREDIENT_CATEGORIES.find((c) => c.id === category);
      return [
        {
          id: category,
          label: cat?.label ?? "",
          desc: cat?.desc ?? "",
          items: filtered,
        },
      ];
    }
    return INGREDIENT_CATEGORIES.map((cat) => ({
      id: cat.id,
      label: cat.label,
      desc: cat.desc,
      items: filtered.filter((i) => i.category === cat.id),
    })).filter((g) => g.items.length > 0);
  }, [filtered, category]);

  return (
    <div className="pb-4">
      <header className="mb-5 pt-1">
        <p className="text-[10px] tracking-[0.3em] text-ink-muted">药食同源</p>
        <h1 className="font-brush text-3xl text-ink">食材百科</h1>
        <p className="mt-1 text-[12px] text-ink-muted">
          按抗炎成分分类，识材知性
        </p>
      </header>

      <div className="relative mb-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索食材、成分…"
          className="w-full rounded-2xl border border-border bg-white/50 py-3 pl-10 pr-4 text-[14px] text-ink placeholder:text-ink-muted/70 focus:border-sage/50 focus:outline-none"
        />
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted">
          ⌕
        </span>
      </div>

      <div className="mb-5 flex gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setCategory("all")}
          className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] ${
            category === "all"
              ? "border-sage bg-sage/10 text-ink"
              : "border-border bg-white/30 text-ink-muted"
          }`}
        >
          全部
        </button>
        {INGREDIENT_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setCategory(cat.id)}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] ${
              category === cat.id
                ? "border-sage bg-sage/10 text-ink"
                : "border-border bg-white/30 text-ink-muted"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-10 text-center text-[13px] text-ink-muted">
          未找到相关食材
        </p>
      ) : (
        <div className="space-y-6">
          {grouped.map((group) => (
            <section key={group.id}>
              {category === "all" && (
                <div className="mb-3">
                  <h2 className="font-brush text-xl text-wood">{group.label}</h2>
                  <p className="text-[10px] text-ink-muted">{group.desc}</p>
                </div>
              )}
              <div className="space-y-2">
                {group.items.map((item) => (
                  <Link
                    key={item.id}
                    href={`/ingredients/${item.id}`}
                    className="flex items-center gap-3 rounded-2xl border border-border bg-white/35 px-3 py-3 active:bg-rice-deep/50"
                  >
                    <IngredientSketch type={item.name} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-[14px] font-medium text-ink">
                          {item.name}
                        </h3>
                        <span className="text-[9px] text-ink-muted">
                          {item.nature}
                        </span>
                      </div>
                      <p className="text-[11px] text-sage">{item.compound}</p>
                      <p className="mt-0.5 line-clamp-1 text-[11px] text-ink-muted">
                        {item.summary}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <ScoreBadge score={item.score} />
                      <span className="mt-1 block text-[10px] text-ink-muted">
                        详情 →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
