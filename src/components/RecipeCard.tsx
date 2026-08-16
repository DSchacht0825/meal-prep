import type { Recipe } from '../data/types';
import { formatTime } from '../utils/formatTime';

interface Props {
  recipe: Recipe;
  selected: boolean;
  onToggle: (id: string) => void;
  onView: (id: string) => void;
}

export function RecipeCard({ recipe, selected, onToggle, onView }: Props) {
  return (
    <div
      className={`rounded-2xl border p-4 flex flex-col gap-3 bg-white transition-shadow ${
        selected ? 'border-emerald-500 ring-2 ring-emerald-200' : 'border-stone-200'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <button
          type="button"
          onClick={() => onView(recipe.id)}
          className="font-semibold text-stone-900 leading-snug text-left hover:text-emerald-700 hover:underline"
        >
          {recipe.name}
        </button>
        <span className="shrink-0 text-xs font-medium text-stone-500 bg-stone-100 rounded-full px-2 py-1 capitalize">
          {recipe.category}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {recipe.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs text-emerald-700 bg-emerald-50 rounded-full px-2 py-0.5"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="text-sm text-stone-500 flex gap-3">
        <span>
          ⏱{' '}
          {recipe.totalTime - recipe.activeTime >= 60
            ? `${formatTime(recipe.activeTime)} active, ${formatTime(recipe.totalTime)} total`
            : formatTime(recipe.totalTime)}
        </span>
        <span>🍽 serves {recipe.servings}</span>
      </div>

      {recipe.swapNote && (
        <p className="text-xs text-stone-500 italic">{recipe.swapNote}</p>
      )}

      <div className="mt-auto flex gap-2">
        <button
          type="button"
          onClick={() => onView(recipe.id)}
          className="rounded-xl px-3 py-2 text-sm font-medium bg-stone-100 text-stone-800 hover:bg-stone-200"
        >
          View recipe
        </button>
        <button
          type="button"
          onClick={() => onToggle(recipe.id)}
          className={`flex-1 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
            selected
              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
              : 'bg-stone-800 text-white hover:bg-stone-900'
          }`}
        >
          {selected ? '✓ Added to plan' : '+ Add to plan'}
        </button>
      </div>
    </div>
  );
}
