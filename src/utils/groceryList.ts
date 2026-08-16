import type { Ingredient, Recipe, GroceryCategory } from '../data/types';

export interface GroceryItem {
  name: string;
  unit: string;
  quantity: number;
  groceryCategory: GroceryCategory;
  fromRecipes: string[];
}

const CATEGORY_ORDER: GroceryCategory[] = [
  'produce',
  'meat',
  'dairy',
  'frozen',
  'pantry',
  'other',
];

export const CATEGORY_LABELS: Record<GroceryCategory, string> = {
  produce: 'Produce',
  meat: 'Meat & Seafood',
  dairy: 'Dairy & Eggs',
  frozen: 'Frozen',
  pantry: 'Pantry',
  other: 'Other',
};

function key(ingredient: Ingredient) {
  return `${ingredient.name.toLowerCase()}|${ingredient.unit.toLowerCase()}`;
}

export function buildGroceryList(recipes: Recipe[]): GroceryItem[] {
  const map = new Map<string, GroceryItem>();

  for (const recipe of recipes) {
    for (const ingredient of recipe.ingredients) {
      const k = key(ingredient);
      const existing = map.get(k);
      if (existing) {
        existing.quantity += ingredient.quantity;
        if (!existing.fromRecipes.includes(recipe.name)) {
          existing.fromRecipes.push(recipe.name);
        }
      } else {
        map.set(k, {
          name: ingredient.name,
          unit: ingredient.unit,
          quantity: ingredient.quantity,
          groceryCategory: ingredient.groceryCategory,
          fromRecipes: [recipe.name],
        });
      }
    }
  }

  return Array.from(map.values()).sort((a, b) => {
    const catDiff =
      CATEGORY_ORDER.indexOf(a.groceryCategory) -
      CATEGORY_ORDER.indexOf(b.groceryCategory);
    if (catDiff !== 0) return catDiff;
    return a.name.localeCompare(b.name);
  });
}

export function groupByCategory(items: GroceryItem[]) {
  const groups = new Map<GroceryCategory, GroceryItem[]>();
  for (const item of items) {
    const list = groups.get(item.groceryCategory) ?? [];
    list.push(item);
    groups.set(item.groceryCategory, list);
  }
  return CATEGORY_ORDER.filter((c) => groups.has(c)).map((c) => ({
    category: c,
    label: CATEGORY_LABELS[c],
    items: groups.get(c)!,
  }));
}
