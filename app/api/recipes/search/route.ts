import { NextRequest, NextResponse } from "next/server";
import { searchRecipes } from "@/lib/recipes-service";

export async function GET(request: NextRequest) {
  const ingredients = request.nextUrl.searchParams.get("ingredients") ?? "";

  try {
    const result = await searchRecipes(ingredients);
    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "菜谱搜索失败，请稍后重试";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
