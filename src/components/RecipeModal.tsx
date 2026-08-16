import type { Recipe } from '../data/types';
import { formatTime } from '../utils/formatTime';

interface Props {
  recipe: Recipe;
  selected: boolean;
  onToggle: (id: string) => void;
  onClose: () => void;
}

export function RecipeModal({ recipe, selected, onToggle, onClose }: Props) {
  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-2 mb-1">
          <h2 className="text-xl font-semibold text-stone-900 leading-snug">{recipe.name}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 text-stone-400 hover:text-stone-700 text-xl leading-none"
          >
            ✕
          </button>
        </div>

        <div className="text-sm text-stone-500 flex gap-3 mb-4">
          <span>
            ⏱{' '}
            {recipe.totalTime - recipe.activeTime >= 60
              ? `${formatTime(recipe.activeTime)} active, ${formatTime(recipe.totalTime)} total`
              : formatTime(recipe.totalTime)}
          </span>
          <span>🍽 serves {recipe.servings}</span>
        </div>

        {recipe.swapNote && (
          <p className="text-xs text-stone-500 italic bg-stone-50 rounded-lg px-3 py-2 mb-4">
            {recipe.swapNote}
          </p>
        )}

        <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-700 mb-2">
          Ingredients
        </h3>
        <ul className="text-sm text-stone-700 flex flex-col gap-1 mb-5">
          {recipe.ingredients.map((ing) => (
            <li key={ing.name}>
              <span className="font-medium">
                {ing.quantity % 1 === 0 ? ing.quantity : ing.quantity.toFixed(2)}
                {ing.unit ? ` ${ing.unit}` : ''}
              </span>{' '}
              {ing.name}
            </li>
          ))}
        </ul>

        <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-700 mb-2">
          Instructions
        </h3>
        <ol className="text-sm text-stone-700 flex flex-col gap-2 mb-6 list-decimal list-inside">
          {recipe.instructions.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>

        <button
          type="button"
          onClick={() => onToggle(recipe.id)}
          className={`w-full rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
            selected
              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
              : 'bg-stone-100 text-stone-800 hover:bg-stone-200'
          }`}
        >
          {selected ? '✓ Added to plan' : '+ Add to plan'}
        </button>
      </div>
    </div>
  );
}
