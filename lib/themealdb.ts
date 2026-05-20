import type { Recipe } from "./types";

const BASE = "https://www.themealdb.com/api/json/v1/1";

export interface MealSummary {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
}

interface MealDetailRaw {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strInstructions: string;
  strCategory: string;
  strArea: string;
  [key: string]: string | null | undefined;
}

function parseIngredients(meal: MealDetailRaw): { name: string; amount: string }[] {
  const list: { name: string; amount: string }[] = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim();
    if (name) {
      list.push({ name, amount: measure || "适量" });
    }
  }
  return list;
}

function parseSteps(instructions: string): string[] {
  return instructions
    .split(/\r?\n/)
    .map((s) => s.replace(/^\d+[\.\)]\s*/, "").trim())
    .filter((s) => s.length > 8)
    .slice(0, 12);
}

function estimateScore(ingredients: { name: string }[], category: string): number {
  const antiKeywords = [
    "salmon",
    "fish",
    "broccoli",
    "spinach",
    "tomato",
    "garlic",
    "ginger",
    "lemon",
    "olive",
    "chicken",
    "vegetable",
    "salad",
  ];
  const text = `${ingredients.map((i) => i.name).join(" ")} ${category}`.toLowerCase();
  let score = 78;
  for (const kw of antiKeywords) {
    if (text.includes(kw)) score += 2;
  }
  return Math.min(94, score);
}

function estimateCookTime(steps: string[]): number {
  const text = steps.join(" ").toLowerCase();
  if (text.includes("hour") || text.includes("90") || text.includes("120"))
    return 75;
  if (text.includes("45") || text.includes("40")) return 45;
  if (text.includes("20") || text.includes("25")) return 25;
  return 35;
}

function estimateNutrition(ingredients: { name: string }[]): {
  calories: string;
  protein: string;
} {
  const text = ingredients.map((i) => i.name).join(" ").toLowerCase();
  const hasFish = /salmon|fish|prawn|tuna/.test(text);
  const hasMeat = /chicken|beef|pork|lamb/.test(text);
  const isLight = /salad|vegetable|tomato|spinach/.test(text);

  if (hasFish) return { calories: "约 280–350 kcal", protein: "约 28–35g" };
  if (hasMeat) return { calories: "约 320–420 kcal", protein: "约 25–32g" };
  if (isLight) return { calories: "约 150–220 kcal", protein: "约 8–15g" };
  return { calories: "约 250–320 kcal", protein: "约 15–22g" };
}

export function mealToRecipe(meal: MealDetailRaw): Recipe {
  const ingredients = parseIngredients(meal);
  const steps = parseSteps(meal.strInstructions || "");
  const score = estimateScore(ingredients, meal.strCategory || "");
  const { calories, protein } = estimateNutrition(ingredients);
  const cookTime = estimateCookTime(steps);

  return {
    id: `tmdb-${meal.idMeal}`,
    source: "themealdb",
    name: meal.strMeal,
    score,
    cookTime,
    tags: [
      meal.strCategory || "西式",
      meal.strArea || "国际",
      ...ingredients.slice(0, 3).map((i) => i.name),
    ],
    imageUrl: meal.strMealThumb,
    imageGradient: "from-sage/15 via-rice to-wood/10",
    imageEmoji: "🍽",
    servings: 2,
    calories,
    protein,
    summary: `${meal.strArea || "国际"}风味 · ${meal.strCategory || "家常菜"}，由 TheMealDB 推荐，可按东方养生原则少油少盐改良。`,
    ingredients,
    steps: steps.length > 0 ? steps : ["请参考原菜谱图片与配料完成烹调。"],
    antiInflammatory: [
      {
        name: "天然食材多酚",
        desc: "蔬果与优质蛋白组合，减少精制糖与反式脂肪摄入。",
      },
      {
        name: "少加工烹调",
        desc: "建议蒸、煮、炖替代油炸，保留营养素活性。",
      },
    ],
    nutrition: [
      { label: "热量", value: calories },
      { label: "蛋白质", value: protein },
      { label: "来源", value: "TheMealDB" },
      { label: "分类", value: meal.strCategory || "—" },
    ],
  };
}

export async function filterByIngredient(
  ingredient: string,
): Promise<MealSummary[]> {
  const res = await fetch(
    `${BASE}/filter.php?i=${encodeURIComponent(ingredient)}`,
    { next: { revalidate: 3600 } },
  );
  if (!res.ok) throw new Error(`TheMealDB 筛选失败: ${ingredient}`);
  const data = (await res.json()) as { meals: MealSummary[] | null };
  return data.meals ?? [];
}

export async function lookupMeal(id: string): Promise<Recipe | null> {
  const res = await fetch(`${BASE}/lookup.php?i=${id}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("TheMealDB 详情获取失败");
  const data = (await res.json()) as { meals: MealDetailRaw[] | null };
  const meal = data.meals?.[0];
  if (!meal) return null;
  return mealToRecipe(meal);
}

export async function searchMealsByIngredients(
  englishIngredients: string[],
  limit = 8,
): Promise<Recipe[]> {
  const summaries = new Map<string, MealSummary>();

  for (const ing of englishIngredients.slice(0, 3)) {
    try {
      const meals = await filterByIngredient(ing);
      for (const m of meals) {
        if (!summaries.has(m.idMeal)) summaries.set(m.idMeal, m);
      }
    } catch {
      // 单个食材失败时继续
    }
  }

  const ids = [...summaries.values()].slice(0, limit);
  const recipes: Recipe[] = [];

  await Promise.all(
    ids.map(async (summary) => {
      try {
        const detail = await lookupMeal(summary.idMeal);
        if (detail) recipes.push(detail);
      } catch {
        // 跳过失败项
      }
    }),
  );

  return recipes;
}
