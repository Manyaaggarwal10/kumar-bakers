import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, RefreshCcw } from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import EmptyState from '../components/EmptyState.jsx';
import FloatingIcon from '../components/FloatingIcon.jsx';
import MenuSearchBar from '../components/menu/MenuSearchBar.jsx';
import NotebookFlip from '../components/menu/NotebookFlip.jsx';
import { useMenu } from '../hooks/useMenu.js';

export default function MenuPage() {
  const {
    categories,
    loading,
    error,
    reload,
    query,
    setQuery,
    searching,
    isSearchActive,
    matchedItemIds,
    firstMatchIndex,
  } = useMenu();

  const flipRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    if (isSearchActive && firstMatchIndex !== null && firstMatchIndex >= 0) {
      flipRef.current?.flipToPage(firstMatchIndex);
    }
  }, [isSearchActive, firstMatchIndex]);

  const noMatches = isSearchActive && !searching && matchedItemIds.size === 0 && firstMatchIndex === null;

  return (
    <div className="min-h-screen flex flex-col bg-cream-100">
      <Navbar />

      <section className="relative max-w-5xl w-full mx-auto px-5 sm:px-8 pt-12 pb-6 text-center">
        <FloatingIcon emoji="🍪" size={26} className="hidden sm:block absolute top-6 left-[8%]" />
        <FloatingIcon
          emoji="🍩"
          size={24}
          className="hidden sm:block absolute top-10 right-[10%]"
          animation="animate-float-slow"
          delay="0.4s"
        />

        <span className="inline-block bg-blush-300/50 text-choc-800 text-xs font-bold tracking-wide uppercase px-3.5 py-1.5 rounded-full mb-4">
          Our Menu
        </span>
        <h1 className="font-display text-4xl sm:text-5xl text-choc-900 mb-3">The recipe notebook</h1>
        <p className="text-choc-700/80 max-w-lg mx-auto mb-8">
          Flip through page by page, or search for a dish and we'll turn
          straight to it.
        </p>

        <MenuSearchBar value={query} onChange={setQuery} searching={searching} />

        {isSearchActive && !searching && (
          <p className="text-xs text-choc-700/60 mt-3">
            {noMatches ? `No matches for "${query}"` : `Showing results for "${query}"`}
          </p>
        )}
      </section>

      <section className="max-w-5xl w-full mx-auto px-5 sm:px-8 pb-12 flex-1">
        {loading && <LoadingSpinner label="Fetching today's menu…" />}

        {!loading && error && (
          <EmptyState
            emoji="😕"
            title="Couldn't load the menu"
            description={error}
            action={
              <button type="button" onClick={reload} className="btn-secondary px-5 py-2.5 text-sm">
                <RefreshCcw size={15} /> Try again
              </button>
            }
          />
        )}

        {!loading && !error && categories.length === 0 && (
          <EmptyState
            emoji="🧁"
            title="The menu is empty right now"
            description="Check back soon — we're baking up something new."
          />
        )}

        {!loading && !error && categories.length > 0 && (
          <>
            <NotebookFlip
              ref={flipRef}
              categories={categories}
              matchedItemIds={isSearchActive ? matchedItemIds : new Set()}
              onFlip={(page) => setCurrentPage(page)}
            />

            <div className="flex sm:hidden items-center justify-center gap-6 mt-5">
              <button
                type="button"
                onClick={() => flipRef.current?.flipToPage(Math.max(0, currentPage - 1))}
                aria-label="Previous page"
                className="w-11 h-11 rounded-full flex items-center justify-center bg-cream-100 border-2 border-choc-800/12 text-choc-800"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="text-sm font-semibold text-choc-700/70">
                {currentPage + 1} / {categories.length}
              </span>
              <button
                type="button"
                onClick={() => flipRef.current?.flipToPage(Math.min(categories.length - 1, currentPage + 1))}
                aria-label="Next page"
                className="w-11 h-11 rounded-full flex items-center justify-center bg-cream-100 border-2 border-choc-800/12 text-choc-800"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <p className="hidden sm:block text-center text-sm font-semibold text-choc-700/60 mt-5">
              Page {currentPage + 1} of {categories.length}
            </p>
          </>
        )}
      </section>

      <Footer />
    </div>
  );
}
