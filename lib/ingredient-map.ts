/** 中文食材 → TheMealDB 英文食材名 */
export const INGREDIENT_MAP: Record<string, string> = {
  番茄: "tomato",
  西红柿: "tomato",
  豆腐: "tofu",
  香菇: "mushroom",
  蘑菇: "mushroom",
  燕麦: "oats",
  紫薯: "sweet potato",
  红薯: "sweet potato",
  姜黄: "turmeric",
  生姜: "ginger",
  姜: "ginger",
  西兰花: "broccoli",
  三文鱼: "salmon",
  鲑鱼: "salmon",
  蓝莓: "blueberry",
  菠菜: "spinach",
  鸡肉: "chicken",
  鸡: "chicken",
  猪肉: "pork",
  牛肉: "beef",
  鱼: "fish",
  鲈鱼: "fish",
  虾: "prawn",
  虾仁: "prawn",
  大蒜: "garlic",
  蒜: "garlic",
  洋葱: "onion",
  胡萝卜: "carrot",
  黄瓜: "cucumber",
  茄子: "eggplant",
  土豆: "potato",
  马铃薯: "potato",
  米饭: "rice",
  米: "rice",
  藜麦: "quinoa",
  柠檬: "lemon",
  橄榄油: "olive oil",
  鸡蛋: "egg",
  蛋: "egg",
  核桃: "walnut",
  杏仁: "almond",
  南瓜: "pumpkin",
  芦笋: "asparagus",
  芹菜: "celery",
  白菜: "cabbage",
  青菜: "cabbage",
  海带: "seaweed",
  豆腐皮: "tofu",
  豆浆: "soy",
  黄豆: "soy",
};

export function parseIngredientList(raw: string): string[] {
  return raw
    .split(/[,，、\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function toMealDbIngredients(chinese: string[]): string[] {
  const result: string[] = [];
  for (const item of chinese) {
    const mapped = INGREDIENT_MAP[item];
    if (mapped && !result.includes(mapped)) {
      result.push(mapped);
    } else if (/^[a-zA-Z\s]+$/.test(item)) {
      const lower = item.toLowerCase();
      if (!result.includes(lower)) result.push(lower);
    }
  }
  return result;
}
