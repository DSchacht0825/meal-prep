import { useMemo, useState } from 'react';
import { recipes } from './data/recipes';
import type { MealCategory } from './data/types';
import { useCart } from './hooks/useCart';
import { RecipeCard } from './components/RecipeCard';
import { RecipeModal } from './components/RecipeModal';
import { GroceryList } from './components/GroceryList';

type Filter = 'all' | MealCategory;

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'breakfast', label: 'Breakfast' },
  { value: 'lunch', label: 'Lunch' },
  { value: 'dinner', label: 'Dinner' },
];

function App() {
  const { selectedIds, toggle, clear } = useCart();
  const [filter, setFilter] = useState<Filter>('all');
  const [view, setView] = useState<'browse' | 'list'>('browse');
  const [viewingRecipeId, setViewingRecipeId] = useState<string | null>(null);

  const visibleRecipes = useMemo(
    () => (filter === 'all' ? recipes : recipes.filter((r) => r.category === filter)),
    [filter],
  );

  const selectedRecipes = useMemo(
    () => recipes.filter((r) => selectedIds.includes(r.id)),
    [selectedIds],
  );

  const viewingRecipe = useMemo(
    () => recipes.find((r) => r.id === viewingRecipeId) ?? null,
    [viewingRecipeId],
  );

  if (view === 'list') {
    return (
      <div className="min-h-screen bg-[#faf8f4] px-4 py-8">
        <GroceryList
          recipes={selectedRecipes}
          onBack={() => setView('browse')}
          onClear={() => {
            clear();
            setView('browse');
          }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf8f4] pb-28">
      <header className="px-4 pt-8 pb-4 max-w-5xl mx-auto text-center">
        <h1 className="text-3xl font-semibold text-stone-900">Family Meal Plan</h1>
        <p className="text-stone-500 mt-1">
          Whole30-style recipes — no soy, no dyes, no added sugar, peanut-free.
          Pick your meals, we'll build the grocery list.
        </p>
      </header>

      <div className="max-w-5xl mx-auto px-4 flex gap-2 justify-center mb-6">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => setFilter(f.value)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              filter === f.value
                ? 'bg-stone-900 text-white'
                : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <main className="max-w-5xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleRecipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            selected={selectedIds.includes(recipe.id)}
            onToggle={toggle}
            onView={setViewingRecipeId}
          />
        ))}
      </main>

      {viewingRecipe && (
        <RecipeModal
          recipe={viewingRecipe}
          selected={selectedIds.includes(viewingRecipe.id)}
          onToggle={toggle}
          onClose={() => setViewingRecipeId(null)}
        />
      )}

      {selectedIds.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 shadow-lg">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
            <span className="text-stone-700 font-medium">
              {selectedIds.length} meal{selectedIds.length === 1 ? '' : 's'} selected
            </span>
            <button
              type="button"
              onClick={() => setView('list')}
              className="rounded-xl bg-emerald-600 text-white px-4 py-2 text-sm font-semibold hover:bg-emerald-700"
            >
              View grocery list →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
