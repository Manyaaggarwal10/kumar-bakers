import { useState } from 'react';
import Modal from '../Modal.jsx';

export default function AddCategoryModal({ open, onClose, onSubmit }) {
  const [name, setName] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    setSubmitting(true);
    const ok = await onSubmit(trimmed);
    setSubmitting(false);
    if (ok !== false) {
      setName('');
      onClose();
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Add category">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="category-name" className="block text-sm font-semibold text-choc-800 mb-1.5">
            Category name
          </label>
          <input
            id="category-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Pastries"
            autoComplete="off"
            className="w-full rounded-xl border-2 border-choc-800/15 bg-cream-100 px-4 py-2.5 text-choc-900 focus:border-toffee-500 transition-colors"
            required
          />
        </div>
        <div className="flex gap-3 pt-1">
          <button type="button" onClick={onClose} className="btn-secondary flex-1 py-2.5 text-sm">
            Cancel
          </button>
          <button type="submit" disabled={submitting} className="btn-primary flex-1 py-2.5 text-sm">
            {submitting ? 'Adding…' : 'Add category'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
