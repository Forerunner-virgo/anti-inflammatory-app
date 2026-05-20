import { Suspense } from "react";
import RecipesListClient from "./RecipesListClient";

export default function RecipesPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-ink-muted">加载中…</div>}>
      <RecipesListClient />
    </Suspense>
  );
}
