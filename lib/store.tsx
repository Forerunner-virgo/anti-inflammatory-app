"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  CookingSession,
  DietRecord,
  Recipe,
  RecipesSearchResponse,
  UserPreferences,
} from "./types";

const STORAGE_KEY = "yangshen-app-v1";

interface PersistedState {
  favorites: string[];
  dietRecords: DietRecord[];
  preferences: UserPreferences;
  generatedRecipes?: Recipe[];
  session?: CookingSession;
  lastSearchKey?: string;
}

interface AppContextValue {
  session: CookingSession;
  setSession: (patch: Partial<CookingSession>) => void;
  generatedRecipes: Recipe[];
  recipes: Recipe[];
  recipesLoading: boolean;
  recipesError: string | null;
  recipesNotice: string | null;
  searchMeta: { apiCount: number; mockCount: number } | null;
  fetchRecipes: (force?: boolean) => Promise<void>;
  favorites: string[];
  toggleFavorite: (recipeId: string) => void;
  isFavorite: (recipeId: string) => boolean;
  getRecipe: (id: string) => Recipe | undefined;
  setRecipeCache: (recipe: Recipe) => void;
  dietRecords: DietRecord[];
  addDietRecord: (record: Omit<DietRecord, "id">) => void;
  preferences: UserPreferences;
  setPreferences: (patch: Partial<UserPreferences>) => void;
  weeklyStats: { day: string; score: number }[];
}

const defaultSession: CookingSession = {
  ingredients: "",
  kitchenware: "wok",
  cookTime: 30,
};

const defaultPrefs: UserPreferences = {
  lowSalt: true,
  vegetarian: false,
  noSpicy: false,
  preferSoup: true,
};

const AppContext = createContext<AppContextValue | null>(null);

function loadPersisted(): PersistedState {
  if (typeof window === "undefined") {
    return { favorites: [], dietRecords: [], preferences: defaultPrefs };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) throw new Error("empty");
    return JSON.parse(raw) as PersistedState;
  } catch {
    return {
      favorites: [],
      dietRecords: getDefaultDietRecords(),
      preferences: defaultPrefs,
    };
  }
}

function getDefaultDietRecords(): DietRecord[] {
  const today = new Date();
  return [
    {
      id: "d1",
      date: today.toISOString().slice(0, 10),
      meal: "早餐",
      items: ["蓝莓燕麦粥", "核桃"],
      score: 88,
    },
    {
      id: "d2",
      date: new Date(today.getTime() - 86400000).toISOString().slice(0, 10),
      meal: "午餐",
      items: ["西兰花香菇小炒", "藜麦饭"],
      score: 91,
    },
    {
      id: "d3",
      date: new Date(today.getTime() - 172800000).toISOString().slice(0, 10),
      meal: "晚餐",
      items: ["清蒸三文鱼", "芦笋"],
      score: 96,
    },
  ];
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [session, setSessionState] = useState<CookingSession>(defaultSession);
  const [generatedRecipes, setGeneratedRecipes] = useState<Recipe[]>([]);
  const [recipesLoading, setRecipesLoading] = useState(false);
  const [recipesError, setRecipesError] = useState<string | null>(null);
  const [recipesNotice, setRecipesNotice] = useState<string | null>(null);
  const [searchMeta, setSearchMeta] = useState<{
    apiCount: number;
    mockCount: number;
  } | null>(null);
  const [lastSearchKey, setLastSearchKey] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [dietRecords, setDietRecords] = useState<DietRecord[]>([]);
  const [preferences, setPreferencesState] =
    useState<UserPreferences>(defaultPrefs);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const data = loadPersisted();
    setFavorites(data.favorites);
    setDietRecords(data.dietRecords);
    setPreferencesState(data.preferences);
    if (data.generatedRecipes?.length) {
      setGeneratedRecipes(data.generatedRecipes);
    }
    if (data.session) setSessionState(data.session);
    if (data.lastSearchKey) setLastSearchKey(data.lastSearchKey);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const payload: PersistedState = {
      favorites,
      dietRecords,
      preferences,
      generatedRecipes,
      session,
      lastSearchKey,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [
    favorites,
    dietRecords,
    preferences,
    generatedRecipes,
    session,
    lastSearchKey,
    hydrated,
  ]);

  const setSession = useCallback((patch: Partial<CookingSession>) => {
    setSessionState((prev) => ({ ...prev, ...patch }));
  }, []);

  const fetchRecipes = useCallback(
    async (force = false) => {
      const key = session.ingredients.trim();
      if (!force && key === lastSearchKey && generatedRecipes.length > 0) {
        return;
      }

      setRecipesLoading(true);
      setRecipesError(null);
      setRecipesNotice(null);

      try {
        const params = new URLSearchParams({ ingredients: key });
        const res = await fetch(`/api/recipes/search?${params}`);

        if (!res.ok) {
          const body = (await res.json().catch(() => ({}))) as {
            error?: string;
          };
          throw new Error(body.error ?? `请求失败 (${res.status})`);
        }

        const data = (await res.json()) as RecipesSearchResponse & {
          error?: string;
        };

        if (data.error) throw new Error(data.error);

        setGeneratedRecipes(data.recipes);
        setSearchMeta({ apiCount: data.apiCount, mockCount: data.mockCount });
        setLastSearchKey(key);
        if (data.message) setRecipesNotice(data.message);
      } catch (e) {
        const msg =
          e instanceof Error ? e.message : "菜谱加载失败，请检查网络后重试";
        setRecipesError(msg);
      } finally {
        setRecipesLoading(false);
      }
    },
    [session.ingredients, lastSearchKey, generatedRecipes.length],
  );

  const setRecipeCache = useCallback((recipe: Recipe) => {
    setGeneratedRecipes((prev) => {
      if (prev.some((r) => r.id === recipe.id)) {
        return prev.map((r) => (r.id === recipe.id ? recipe : r));
      }
      return [...prev, recipe];
    });
  }, []);

  const toggleFavorite = useCallback((recipeId: string) => {
    setFavorites((prev) =>
      prev.includes(recipeId)
        ? prev.filter((id) => id !== recipeId)
        : [...prev, recipeId],
    );
  }, []);

  const isFavorite = useCallback(
    (recipeId: string) => favorites.includes(recipeId),
    [favorites],
  );

  const getRecipe = useCallback(
    (id: string) => generatedRecipes.find((r) => r.id === id),
    [generatedRecipes],
  );

  const addDietRecord = useCallback((record: Omit<DietRecord, "id">) => {
    setDietRecords((prev) => [
      { ...record, id: `d-${Date.now()}` },
      ...prev,
    ]);
  }, []);

  const setPreferences = useCallback((patch: Partial<UserPreferences>) => {
    setPreferencesState((prev) => ({ ...prev, ...patch }));
  }, []);

  const weeklyStats = useMemo(() => {
    const days = ["一", "二", "三", "四", "五", "六", "日"];
    const base = [82, 88, 91, 85, 94, 90, 87];
    return days.map((day, i) => ({
      day,
      score: base[i] + (favorites.length > 0 ? 2 : 0),
    }));
  }, [favorites.length]);

  const value = useMemo(
    () => ({
      session,
      setSession,
      generatedRecipes,
      recipes: generatedRecipes,
      recipesLoading,
      recipesError,
      recipesNotice,
      searchMeta,
      fetchRecipes,
      favorites,
      toggleFavorite,
      isFavorite,
      getRecipe,
      setRecipeCache,
      dietRecords,
      addDietRecord,
      preferences,
      setPreferences,
      weeklyStats,
    }),
    [
      session,
      setSession,
      generatedRecipes,
      recipesLoading,
      recipesError,
      recipesNotice,
      searchMeta,
      fetchRecipes,
      favorites,
      toggleFavorite,
      isFavorite,
      getRecipe,
      setRecipeCache,
      dietRecords,
      addDietRecord,
      preferences,
      setPreferences,
      weeklyStats,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
