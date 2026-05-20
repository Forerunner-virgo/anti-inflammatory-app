import { filterMockRecipes } from "./mock-recipes";
import {
  parseIngredientList,
  toMealDbIngredients,
} from "./ingredient-map";
import { searchMealsByIngredients } from "./themealdb";
import type { Recipe, RecipesSearchResponse } from "./types";

export async function searchRecipes(
  ingredientsRaw: string,
): Promise<RecipesSearchResponse> {
  const chineseList = parseIngredientList(ingredientsRaw);
  const englishList = toMealDbIngredients(chineseList);

  const mockRecipes = filterMockRecipes(chineseList);

  let apiRecipes: Recipe[] = [];
  let apiError: string | undefined;

  if (englishList.length > 0) {
    try {
      apiRecipes = await searchMealsByIngredients(englishList, 8);
    } catch (e) {
      apiError =
        e instanceof Error ? e.message : "TheMealDB 暂时无法连接，已展示精选菜谱";
    }
  } else if (chineseList.length > 0) {
    apiError = "部分食材暂无英文映射，已为您匹配东方精选菜谱";
  }

  const seen = new Set<string>();
  const merged: Recipe[] = [];

  for (const r of mockRecipes) {
    if (!seen.has(r.id)) {
      seen.add(r.id);
      merged.push(r);
    }
  }

  for (const r of apiRecipes) {
    if (!seen.has(r.id)) {
      seen.add(r.id);
      merged.push(r);
    }
  }

  return {
    recipes: merged,
    matchedIngredients: chineseList,
    apiCount: apiRecipes.length,
    mockCount: mockRecipes.length,
    message: apiError,
  };
}
