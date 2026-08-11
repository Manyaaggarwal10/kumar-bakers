import { Trash2, Plus } from 'lucide-react';
import InlineEditableText from './InlineEditableText.jsx';

export default function CategoryList({ categories, selectedId, onSelect, onRename, onDelete, onAddClick }) {
  return (
    <div className="paper-card p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-lg text-choc-900">Categories</h2>
        <span className="text-xs font-semibold text-choc-700/50">{categories.length}</span>
      </div>

      {categories.length === 0 ? (
        <p className="text-sm text-choc-700/60 italic py-4 text-center">
          No categories yet. Add your first one below.
        </p>
      ) : (
        <ul className="space-y-2">
          {categories.map((category) => {
            const isSelected = category.id === selectedId;
            return (
              <li
                key={category.id}
                onClick={() => onSelect(category.id)}
                className={`group flex items-center justify-between gap-2 rounded-2xl px-4 py-3 cursor-pointer transition-colors ${
                  isSelected
                    ? 'bg-choc-800 text-cream-100'
                    : 'bg-cream-200/60 text-choc-800 hover:bg-blush-200/60'
                }`}
              >
                <InlineEditableText
                  value={category.name}
                  onSave={(value) => onRename(category.id, value)}
                  textClassName="font-medium"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(category.id);
                  }}
                  aria-label={`Delete ${category.name}`}
                  className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center transition-colors ${
                    isSelected
                      ? 'text-cream-100/70 hover:bg-cream-100/15'
                      : 'text-choc-700/50 hover:text-white hover:bg-red-400'
                  }`}
                >
                  <Trash2 size={15} />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <button type="button" onClick={onAddClick} className="btn-secondary w-full mt-5 py-2.5 text-sm">
        <Plus size={16} strokeWidth={2.5} /> Add Category
      </button>
    </div>
  );
}
