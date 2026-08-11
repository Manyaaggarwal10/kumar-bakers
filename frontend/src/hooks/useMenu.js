import { useCallback, useEffect, useRef, useState } from 'react';
import { getMenu, searchMenu } from '../services/api.js';

/**
 * Loads the live menu from GET /menu and exposes a debounced search that
 * calls GET /menu/search?q=. Search results report back which category
 * (by id) the first match belongs to, so the page can auto-flip there.
 */
export function useMenu() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [matchedCategoryIds, setMatchedCategoryIds] = useState(null); // null = no active search
  const [matchedItemIds, setMatchedItemIds] = useState(new Set());

  const debounceRef = useRef(null);
  const requestIdRef = useRef(0);

  const loadMenu = useCallback(async () => {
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
    loadMenu();
  }, [loadMenu]);

  useEffect(() => {
    clearTimeout(debounceRef.current);

    const trimmed = query.trim();
    if (!trimmed) {
      setMatchedCategoryIds(null);
      setMatchedItemIds(new Set());
      setSearching(false);
      return;
    }

    setSearching(true);
    debounceRef.current = setTimeout(async () => {
      const thisRequestId = ++requestIdRef.current;
      try {
        const results = await searchMenu(trimmed);
        if (thisRequestId !== requestIdRef.current) return; // stale response

        const list = Array.isArray(results) ? results : [];
        const categoryIds = list.map((c) => c.id);
        const itemIds = new Set(
          list.flatMap((c) => (c.items ?? []).map((item) => item.id))
        );
        setMatchedCategoryIds(categoryIds);
        setMatchedItemIds(itemIds);
      } catch {
        setMatchedCategoryIds([]);
        setMatchedItemIds(new Set());
      } finally {
        if (thisRequestId === requestIdRef.current) setSearching(false);
      }
    }, 300);

    return () => clearTimeout(debounceRef.current);
  }, [query]);

  // Index (within `categories`) of the first category that matched the
  // current search — used to auto-flip the notebook to that page.
  const firstMatchIndex =
    matchedCategoryIds && matchedCategoryIds.length > 0
      ? categories.findIndex((c) => c.id === matchedCategoryIds[0])
      : null;

  return {
    categories,
    loading,
    error,
    reload: loadMenu,
    query,
    setQuery,
    searching,
    isSearchActive: matchedCategoryIds !== null,
    matchedCategoryIds,
    matchedItemIds,
    firstMatchIndex,
  };
}
