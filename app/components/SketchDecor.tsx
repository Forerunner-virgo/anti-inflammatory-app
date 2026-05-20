import type { ReactNode } from "react";

/** 简笔油画风格装饰插画 */
export function SketchBamboo() {
  return (
    <svg
      viewBox="0 0 120 80"
      className="pointer-events-none absolute -right-2 top-12 h-20 w-28 opacity-70"
      aria-hidden
    >
      <path
        className="sketch-stroke"
        d="M95 75 Q88 40 92 8 M78 70 Q72 35 76 12 M62 68 Q58 32 64 15"
      />
      <path
        className="sketch-stroke opacity-60"
        d="M92 25 Q75 22 58 28 M76 42 Q60 38 48 44"
      />
      <ellipse cx="55" cy="26" rx="8" ry="3" className="sketch-fill" />
      <ellipse cx="48" cy="44" rx="7" ry="2.5" className="sketch-fill" />
    </svg>
  );
}

export function SketchTeapot() {
  return (
    <svg
      viewBox="0 0 64 48"
      className="h-12 w-16 opacity-80"
      aria-hidden
    >
      <path
        className="sketch-stroke"
        d="M12 28 C12 18 22 12 32 12 C42 12 52 18 52 28 L52 34 C52 40 44 44 32 44 C20 44 12 40 12 34 Z"
      />
      <path className="sketch-stroke" d="M52 24 Q62 20 60 30 Q58 36 52 32" />
      <path className="sketch-stroke" d="M28 12 Q30 4 34 6" />
      <ellipse cx="32" cy="28" rx="14" ry="8" className="sketch-fill" />
    </svg>
  );
}

export function IngredientSketch({ type }: { type: string }) {
  const paths: Record<string, ReactNode> = {
    姜黄: (
      <>
        <circle cx="24" cy="24" r="14" className="sketch-fill" />
        <path className="sketch-stroke" d="M16 20 Q24 16 32 22 M18 28 Q24 32 30 26" />
      </>
    ),
    西兰花: (
      <>
        <path className="sketch-stroke" d="M24 38 L24 28" />
        <path
          className="sketch-fill"
          d="M14 26 Q24 10 34 26 Q24 32 14 26"
        />
      </>
    ),
    三文鱼: (
      <>
        <ellipse cx="24" cy="24" rx="16" ry="10" className="sketch-fill" />
        <path className="sketch-stroke" d="M10 24 Q24 18 38 24 M14 22 L12 20 M18 26 L16 28" />
      </>
    ),
    蓝莓: (
      <>
        <circle cx="18" cy="26" r="6" className="sketch-fill" />
        <circle cx="28" cy="22" r="5" className="sketch-fill" />
        <circle cx="30" cy="32" r="5" className="sketch-fill" />
      </>
    ),
    菠菜: (
      <>
        <path className="sketch-stroke" d="M24 38 L24 26" />
        <path className="sketch-fill" d="M12 28 Q24 12 36 28 Q24 34 12 28" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 48 48" className="h-11 w-11 shrink-0" aria-hidden>
      {paths[type] ?? (
        <circle cx="24" cy="24" r="12" className="sketch-fill" />
      )}
    </svg>
  );
}
