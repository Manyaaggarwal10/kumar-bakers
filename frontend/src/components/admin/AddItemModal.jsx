import { useState } from 'react';
import Modal from '../Modal.jsx';

export default function AddItemModal({ open, onClose, onSubmit, categoryName }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName || price === '' || Number(price) < 0) return;
    setSubmitting(true);
    const ok = await onSubmit({ name: trimmedName, price: Number(price) });
    setSubmitting(false);
    if (ok !== false) {
      setName('');
      setPrice('');
      onClose();
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={categoryName ? `Add item to ${categoryName}` : 'Add item'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="item-name" className="block text-sm font-semibold text-choc-800 mb-1.5">
            Item name
          </label>
          <input
            id="item-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Almond Croissant"
            autoComplete="off"
            className="w-full rounded-xl border-2 border-choc-800/15 bg-cream-100 px-4 py-2.5 text-choc-900 focus:border-toffee-500 transition-colors"
            required
          />
        </div>
        <div>
          <label htmlFor="item-price" className="block text-sm font-semibold text-choc-800 mb-1.5">
            Price (₹)
          </label>
          <input
            id="item-price"
            type="number"
            min="0"
            step="1"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="e.g. 120"
            className="w-full rounded-xl border-2 border-choc-800/15 bg-cream-100 px-4 py-2.5 text-choc-900 focus:border-toffee-500 transition-colors"
            required
          />
        </div>
        <div className="flex gap-3 pt-1">
          <button type="button" onClick={onClose} className="btn-secondary flex-1 py-2.5 text-sm">
            Cancel
          </button>
          <button type="submit" disabled={submitting} className="btn-primary flex-1 py-2.5 text-sm">
            {submitting ? 'Adding…' : 'Add item'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
