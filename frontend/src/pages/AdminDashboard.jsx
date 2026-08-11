import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, RefreshCcw } from 'lucide-react';
import { useAdminMenu } from '../hooks/useAdminMenu.js';
import { useAuth } from '../context/AuthContext.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import EmptyState from '../components/EmptyState.jsx';
import CategoryList from '../components/admin/CategoryList.jsx';
import ItemsPanel from '../components/admin/ItemsPanel.jsx';
import AddCategoryModal from '../components/admin/AddCategoryModal.jsx';
import AddItemModal from '../components/admin/AddItemModal.jsx';

export default function AdminDashboard() {
  const {
    categories,
    loading,
    error,
    reload,
    addCategory,
    renameCategory,
    removeCategory,
    addItem,
    editItem,
    removeItem,
  } = useAdminMenu();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [selectedId, setSelectedId] = useState(null);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [itemModalOpen, setItemModalOpen] = useState(false);

  const selectedCategory = categories.find((c) => c.id === selectedId) ?? null;

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  const handleDeleteCategory = (id) => {
    if (id === selectedId) setSelectedId(null);
    removeCategory(id);
  };

  return (
    <div className="min-h-screen bg-cream-100">
      <header className="sticky top-0 z-40 bg-cream-100 border-b border-choc-800/10">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-5 sm:px-8 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">🥐</span>
            <div>
              <p className="font-display text-lg text-choc-800 leading-none">Kumar Bakers</p>
              <p className="text-[11px] text-choc-700/60 font-semibold tracking-wide uppercase mt-0.5">
                Admin dashboard
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-choc-700 hover:text-toffee-600 transition-colors"
          >
            <LogOut size={16} /> Log out
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 sm:px-8 py-10">
        <div className="mb-8">
          <h1 className="font-display text-3xl sm:text-4xl text-choc-900 mb-1.5">Manage the menu</h1>
          <p className="text-choc-700/75 text-sm">
            Changes save instantly to the live menu — no publish step needed.
          </p>
        </div>

        {loading && <LoadingSpinner label="Loading categories…" />}

        {!loading && error && (
          <EmptyState
            emoji="😕"
            title="Couldn't load the dashboard"
            description={error}
            action={
              <button type="button" onClick={reload} className="btn-secondary px-5 py-2.5 text-sm">
                <RefreshCcw size={15} /> Try again
              </button>
            }
          />
        )}

        {!loading && !error && (
          <div className="grid md:grid-cols-2 gap-6 items-start">
            <CategoryList
              categories={categories}
              selectedId={selectedId}
              onSelect={setSelectedId}
              onRename={renameCategory}
              onDelete={handleDeleteCategory}
              onAddClick={() => setCategoryModalOpen(true)}
            />
            <ItemsPanel
              category={selectedCategory}
              onRenameItem={(itemId, value) => editItem(selectedCategory.id, itemId, { name: value })}
              onEditPrice={(itemId, value) => editItem(selectedCategory.id, itemId, { price: Number(value) })}
              onDeleteItem={(itemId) => removeItem(selectedCategory.id, itemId)}
              onAddClick={() => setItemModalOpen(true)}
            />
          </div>
        )}
      </main>

      <AddCategoryModal open={categoryModalOpen} onClose={() => setCategoryModalOpen(false)} onSubmit={addCategory} />
      <AddItemModal
        open={itemModalOpen}
        onClose={() => setItemModalOpen(false)}
        onSubmit={(payload) => addItem(selectedCategory?.id, payload)}
        categoryName={selectedCategory?.name}
      />
    </div>
  );
}
