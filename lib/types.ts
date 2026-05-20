export type KitchenwareId =
  | "wok"
  | "steamer"
  | "pot"
  | "oven"
  | "blender"
  | "rice";

export type RecipeSource = "mock" | "themealdb";

export interface CookingSession {
  ingredients: string;
  kitchenware: KitchenwareId;
  cookTime: number;
}

export interface Recipe {
  id: string;
  source: RecipeSource;
  name: string;
  score: number;
  cookTime: number;
  tags: string[];
  imageUrl?: string;
  imageGradient: string;
  imageEmoji: string;
  servings: number;
  ingredients: { name: string; amount: string }[];
  steps: string[];
  antiInflammatory: { name: string; desc: string }[];
  nutrition: { label: string; value: string }[];
  calories: string;
  protein: string;
  summary: string;
}

export interface IngredientItem {
  id: string;
  name: string;
  category: string;
  categoryLabel: string;
  nature: string;
  score: number;
  compound: string;
  summary: string;
  benefits: string[];
  pairing: string[];
  caution?: string;
}

export interface DietRecord {
  id: string;
  date: string;
  meal: string;
  items: string[];
  score: number;
}

export interface UserPreferences {
  lowSalt: boolean;
  vegetarian: boolean;
  noSpicy: boolean;
  preferSoup: boolean;
}

export interface RecipesSearchResponse {
  recipes: Recipe[];
  matchedIngredients: string[];
  apiCount: number;
  mockCount: number;
  message?: string;
}
