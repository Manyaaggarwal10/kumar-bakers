import { useCallback, useEffect, useState } from 'react';
import {
  getMenu,
  createCategory,
  updateCategory,
  deleteCategory,
  createItem,
  updateItem,
  deleteItem,
} from '../services/api.js';
import { useToast } from '../context/ToastContext.jsx';

const tempId = () => `temp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

/**
 * Owns the categories/items list for the admin dashboard and applies every
 * create/rename/delete optimistically: the UI updates immediately, the
 * request fires in the background, and the change is rolled back (with a
 * toast) if the backend rejects it. No page reloads.
 */
export function useAdminMenu() {
  const toast = useToast();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getMenu();
      setCategories(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  /* ------------------------------ categories ------------------------------ */

  const addCategory = useCallback(
    async (name) => {
      const optimistic = { id: tempId(), name, items: [] };
      setCategories((prev) => [...prev, optimistic]);
      try {
        const created = await createCategory({ name });
        setCategories((prev) =>
          prev.map((c) => (c.id === optimistic.id ? { ...optimistic, ...created, items: created.items ?? [] } : c))
        );
        toast.success(`"${name}" added to the menu.`);
        return true;
      } catch (err) {
        setCategories((prev) => prev.filter((c) => c.id !== optimistic.id));
        toast.error(err.message || 'Could not add that category.');
        return false;
      }
    },
    [toast]
  );

  const renameCategory = useCallback(
    async (id, newName) => {
      let previousName;
      setCategories((prev) =>
        prev.map((c) => {
          if (c.id === id) {
            previousName = c.name;
            return { ...c, name: newName };
          }
          return c;
        })
      );
      try {
        await updateCategory(id, { name: newName });
        toast.success('Category renamed.');
      } catch (err) {
        setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, name: previousName } : c)));
        toast.error(err.message || 'Could not rename that category.');
      }
    },
    [toast]
  );

  const removeCategory = useCallback(
    async (id) => {
      const previous = categories;
      const removed = categories.find((c) => c.id === id);
      setCategories((prev) => prev.filter((c) => c.id !== id));
      try {
        await deleteCategory(id);
        toast.success(`"${removed?.name ?? 'Category'}" deleted.`);
      } catch (err) {
        setCategories(previous);
        toast.error(err.message || 'Could not delete that category.');
      }
    },
    [categories, toast]
  );

  /* --------------------------------- items -------------------------------- */

  const addItem = useCallback(
    async (categoryId, { name, price }) => {
      const optimistic = { id: tempId(), name, price: Number(price), category_id: categoryId };
      setCategories((prev) =>
        prev.map((c) => (c.id === categoryId ? { ...c, items: [...(c.items ?? []), optimistic] } : c))
      );
      try {
        const created = await createItem({ name, price: Number(price), category_id: categoryId });
        setCategories((prev) =>
          prev.map((c) =>
            c.id === categoryId
              ? { ...c, items: c.items.map((it) => (it.id === optimistic.id ? { ...optimistic, ...created } : it)) }
              : c
          )
        );
        toast.success(`"${name}" added.`);
        return true;
      } catch (err) {
        setCategories((prev) =>
          prev.map((c) => (c.id === categoryId ? { ...c, items: c.items.filter((it) => it.id !== optimistic.id) } : c))
        );
        toast.error(err.message || 'Could not add that item.');
        return false;
      }
    },
    [toast]
  );

  const editItem = useCallback(
    async (categoryId, itemId, patch) => {
      let previousItem;
      setCategories((prev) =>
        prev.map((c) =>
          c.id === categoryId
            ? {
                ...c,
                items: c.items.map((it) => {
                  if (it.id === itemId) {
                    previousItem = it;
                    return { ...it, ...patch };
                  }
                  return it;
                }),
              }
            : c
        )
      );
      try {
        await updateItem(itemId, patch);
        toast.success('Item updated.');
      } catch (err) {
        setCategories((prev) =>
          prev.map((c) =>
            c.id === categoryId
              ? { ...c, items: c.items.map((it) => (it.id === itemId ? previousItem : it)) }
              : c
          )
        );
        toast.error(err.message || 'Could not update that item.');
      }
    },
    [toast]
  );

  const removeItem = useCallback(
    async (categoryId, itemId) => {
      const previous = categories;
      setCategories((prev) =>
        prev.map((c) => (c.id === categoryId ? { ...c, items: c.items.filter((it) => it.id !== itemId) } : c))
      );
      try {
        await deleteItem(itemId);
        toast.success('Item deleted.');
      } catch (err) {
        setCategories(previous);
        toast.error(err.message || 'Could not delete that item.');
      }
    },
    [categories, toast]
  );

  return {
    categories,
    loading,
    error,
    reload: load,
    addCategory,
    renameCategory,
    removeCategory,
    addItem,
    editItem,
    removeItem,
  };
}
