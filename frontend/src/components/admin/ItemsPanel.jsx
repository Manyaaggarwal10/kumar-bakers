import { Trash2, Plus, IndianRupee } from 'lucide-react';
import InlineEditableText from './InlineEditableText.jsx';
import EmptyState from '../EmptyState.jsx';

export default function ItemsPanel({ category, onRenameItem, onEditPrice, onDeleteItem, onAddClick }) {
  if (!category) {
    return (
      <div className="paper-card p-5 sm:p-6">
        <EmptyState
          emoji="👈"
          title="Pick a category"
          description="Select a category on the left to view and edit its items."
        />
      </div>
    );
  }

  const items = category.items ?? [];

  return (
    <div className="paper-card p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-lg text-choc-900">
          Items <span className="text-choc-700/50 font-body font-normal text-sm">— {category.name}</span>
        </h2>
        <span className="text-xs font-semibold text-choc-700/50">{items.length}</span>
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-choc-700/60 italic py-4 text-center">No items in this category yet.</p>
      ) : (
        <>
          <div className="hidden sm:grid grid-cols-[1fr,auto,auto] gap-4 px-4 pb-2 text-[11px] font-bold tracking-wide uppercase text-choc-700/50">
            <span>Item</span>
            <span className="w-20 text-right">Price</span>
            <span className="w-9" />
          </div>
          <ul className="space-y-2">
            {items.map((item) => (
              <li
                key={item.id}
                className="grid grid-cols-[1fr,auto,auto] items-center gap-3 sm:gap-4 bg-cream-200/60 rounded-2xl px-4 py-3"
              >
                <InlineEditableText
                  value={item.name}
                  onSave={(value) => onRenameItem(item.id, value)}
                  textClassName="font-medium text-choc-800"
                />
                <span className="w-20 flex justify-end">
                  <InlineEditableText
                    value={item.price}
                    type="number"
                    onSave={(value) => onEditPrice(item.id, value)}
                    textClassName="font-display font-semibold text-toffee-600 inline-flex items-center gap-0.5"
                    formatDisplay={(v) => (
                      <span className="inline-flex items-center gap-0.5">
                        <IndianRupee size={12} strokeWidth={2.5} />
                        {v}
                      </span>
                    )}
                  />
                </span>
                <button
                  type="button"
                  onClick={() => onDeleteItem(item.id)}
                  aria-label={`Delete ${item.name}`}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-choc-700/50 hover:text-white hover:bg-red-400 transition-colors justify-self-end"
                >
                  <Trash2 size={15} />
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      <button type="button" onClick={onAddClick} className="btn-secondary w-full mt-5 py-2.5 text-sm">
        <Plus size={16} strokeWidth={2.5} /> Add Item
      </button>
    </div>
  );
}
