import { NextRequest, NextResponse } from "next/server";
import { MOCK_RECIPES } from "@/lib/mock-recipes";
import { lookupMeal } from "@/lib/themealdb";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id: rawId } = await params;
  const id = decodeURIComponent(rawId);

  try {
    if (id.startsWith("mock-")) {
      const recipe = MOCK_RECIPES.find((r) => r.id === id);
      if (!recipe) {
        return NextResponse.json({ error: "菜谱未找到" }, { status: 404 });
      }
      return NextResponse.json({ recipe });
    }

    if (id.startsWith("tmdb-")) {
      const mealId = id.replace("tmdb-", "");
      const recipe = await lookupMeal(mealId);
      if (!recipe) {
        return NextResponse.json({ error: "菜谱未找到" }, { status: 404 });
      }
      return NextResponse.json({ recipe });
    }

    return NextResponse.json({ error: "无效的菜谱 ID" }, { status: 400 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "获取菜谱详情失败";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
