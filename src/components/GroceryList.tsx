import type { Recipe } from '../data/types';
import { buildGroceryList, groupByCategory } from '../utils/groceryList';

interface Props {
  recipes: Recipe[];
  onBack: () => void;
  onClear: () => void;
}

export function GroceryList({ recipes, onBack, onClear }: Props) {
  const items = buildGroceryList(recipes);
  const groups = groupByCategory(items);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <button
          type="button"
          onClick={onBack}
          className="text-sm font-medium text-stone-600 hover:text-stone-900"
        >
          ← Back to recipes
        </button>
        {recipes.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="text-sm font-medium text-red-500 hover:text-red-700"
          >
            Clear plan
          </button>
        )}
      </div>

      <h1 className="text-2xl font-semibold text-stone-900 mb-1">Grocery List</h1>
      <p className="text-sm text-stone-500 mb-6">
        For {recipes.length} meal{recipes.length === 1 ? '' : 's'}
      </p>

      {recipes.length === 0 ? (
        <p className="text-stone-500">
          No meals selected yet. Go back and add some to build your list.
        </p>
      ) : (
        <div className="flex flex-col gap-6">
          {groups.map((group) => (
            <div key={group.category}>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-emerald-700 mb-2">
                {group.label}
              </h2>
              <ul className="flex flex-col gap-1">
                {group.items.map((item) => (
                  <li
                    key={`${item.name}-${item.unit}`}
                    className="flex items-start gap-2 text-stone-800 bg-white rounded-lg px-3 py-2 border border-stone-200"
                  >
                    <input type="checkbox" className="mt-1" />
                    <span>
                      <span className="font-medium">
                        {item.quantity % 1 === 0 ? item.quantity : item.quantity.toFixed(2)}
                        {item.unit ? ` ${item.unit}` : ''}
                      </span>{' '}
                      {item.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-stone-500 mb-2">
              Meals in this plan
            </h2>
            <ul className="text-sm text-stone-600 list-disc list-inside">
              {recipes.map((r) => (
                <li key={r.id}>{r.name}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
