export type MealCategory = 'breakfast' | 'lunch' | 'dinner';

export type GroceryCategory =
  | 'produce'
  | 'meat'
  | 'pantry'
  | 'dairy'
  | 'frozen'
  | 'other';

export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
  groceryCategory: GroceryCategory;
}

export interface Recipe {
  id: string;
  name: string;
  category: MealCategory;
  servings: number;
  activeTime: number;
  totalTime: number;
  kidFriendly: boolean;
  tags: string[];
  swapNote?: string;
  ingredients: Ingredient[];
  instructions: string[];
}
